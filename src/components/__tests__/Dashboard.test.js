import React from 'react';
import { render, wait, act } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Dashboard from '../Dashboard';
import { useAuth } from '../../contexts/AuthContext';
import { firestore } from '../../firebase';

// Mock dependencies
jest.mock('../../contexts/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../../firebase', () => ({
  firestore: {
    collection: jest.fn(),
  },
  auth: {},
  functions: {},
  database: {},
  storage: {},
}));

jest.mock('react-router-dom', () => ({
  useHistory: () => ({
    push: jest.fn(),
  }),
  Link: ({ children }) => <div>{children}</div>,
}));

jest.mock('../PostCard', () => (props) => <div data-testid="post-card">{props.data.data.title}</div>);

jest.mock('../CRUD_firestore', () => {
  return jest.fn().mockImplementation(() => {
    return {};
  });
});

// Mock react-loading
jest.mock('react-loading', () => () => <div data-testid="loading">Loading...</div>);

describe('Dashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders loading initially and then data', async () => {
    // Setup mocks
    useAuth.mockReturnValue({
      currentUser: { email: 'test@example.com' },
      logout: jest.fn(),
    });

    const mockGet = jest.fn().mockResolvedValue({
      forEach: (callback) => {
        // Mock two docs
        const docs = [
          { id: '1', data: () => ({ title: 'Post 1' }) },
          { id: '2', data: () => ({ title: 'Post 2' }) },
        ];
        docs.forEach(callback);
      },
    });

    firestore.collection.mockReturnValue({
      doc: jest.fn().mockReturnValue({
        collection: jest.fn().mockReturnValue({
          get: mockGet,
        }),
      }),
    });

    let component;
    await act(async () => {
      component = render(<Dashboard />);
    });

    const { getByText, queryByTestId, queryAllByTestId } = component;

    // Check if data is loaded
    await wait(() => {
      expect(queryByTestId('loading')).toBeNull();
    });

    // Verify calls
    // It should have called firestore
    expect(firestore.collection).toHaveBeenCalledWith('posts');

    // Verify items are rendered
    const items = queryAllByTestId('post-card');
    expect(items.length).toBe(2);
    expect(items[0]).toHaveTextContent('Post 1');
    expect(items[1]).toHaveTextContent('Post 2');
  });
});
