import React from 'react';
import { render, wait, act } from '@testing-library/react';
import Dashboard from './Dashboard';
import { firestore } from '../firebase';
import '@testing-library/jest-dom/extend-expect';

// Mock dependencies
jest.mock("../contexts/AuthContext", () => ({
  useAuth: () => ({
    currentUser: { email: "test@test.com" },
    logout: jest.fn()
  })
}));

jest.mock("react-router-dom", () => ({
  useHistory: () => ({ push: jest.fn() }),
  Link: ({ children }) => <div>{children}</div>
}));

jest.mock("./PostCard", () => () => <div data-testid="postcard">PostCard</div>);

// Mock Firebase
jest.mock("../firebase", () => ({
  firestore: {
    collection: jest.fn()
  },
  functions: {}
}));

describe('Dashboard Component', () => {
  let mockGet;

  beforeEach(() => {
    jest.clearAllMocks();
    mockGet = jest.fn();

    // Setup the chain: firestore.collection().doc().collection().get()
    const mockCollectionFn = jest.fn();
    const mockDocFn = jest.fn();

    firestore.collection.mockImplementation(() => ({
      doc: mockDocFn
    }));

    mockDocFn.mockImplementation(() => ({
        collection: mockCollectionFn
    }));

    mockCollectionFn.mockImplementation(() => ({
        get: mockGet
    }));
  });

  test('fetches data on mount', async () => {
    // Setup mock data
    const mockData = [
      { id: '1', data: () => ({ title: 'Post 1' }) },
      { id: '2', data: () => ({ title: 'Post 2' }) }
    ];

    mockGet.mockResolvedValue({
      forEach: (callback) => mockData.forEach(callback)
    });

    await act(async () => {
       render(<Dashboard />);
    });

    // In v9, wait is used like waitFor
    await wait(() => {
        expect(firestore.collection).toHaveBeenCalledWith('posts');
    });

    expect(mockGet).toHaveBeenCalled();
  });
});
