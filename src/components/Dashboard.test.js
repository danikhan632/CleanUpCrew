import React from 'react';
import { render, wait } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Dashboard from './Dashboard';
import { useAuth } from '../contexts/AuthContext';
import { firestore } from '../firebase';

// Mock dependencies
jest.mock('../contexts/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../firebase', () => ({
  firestore: {
    collection: jest.fn(),
  },
  functions: {},
}));

jest.mock('react-router-dom', () => ({
  useHistory: () => ({
    push: jest.fn(),
  }),
  Link: ({ children }) => <div>{children}</div>,
}));

jest.mock('./PostCard', () => () => <div data-testid="post-card">PostCard</div>);
jest.mock('./CRUD_firestore', () => class {});
jest.mock('react-loading', () => () => <div data-testid="loading">Loading...</div>);

describe('Dashboard Component', () => {
  const mockLogout = jest.fn();
  const mockUser = { email: 'test@example.com' };

  beforeEach(() => {
    useAuth.mockReturnValue({
      currentUser: mockUser,
      logout: mockLogout,
    });

    // Mock firestore chain: collection().doc().collection().get()
    const mockGet = jest.fn().mockResolvedValue({
      forEach: (callback) => {
        const docs = [
          { id: '1', data: () => ({ title: 'Post 1' }) },
          { id: '2', data: () => ({ title: 'Post 2' }) },
        ];
        docs.forEach(callback);
      },
    });

    const mockCollection2 = jest.fn().mockReturnValue({ get: mockGet });
    const mockDoc = jest.fn().mockReturnValue({ collection: mockCollection2 });
    const mockCollection1 = jest.fn().mockReturnValue({ doc: mockDoc });

    firestore.collection.mockImplementation(mockCollection1);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('fetches and renders posts', async () => {
    const { getAllByTestId } = render(<Dashboard />);

    // Wait for the posts to be rendered
    await wait(() => {
        const posts = getAllByTestId('post-card');
        expect(posts).toHaveLength(2);
    });

    expect(firestore.collection).toHaveBeenCalledWith('posts');
  });
});
