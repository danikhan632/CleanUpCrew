import React from 'react';
import { render, wait } from '@testing-library/react';
import Dashboard from './Dashboard';
import { useAuth } from '../contexts/AuthContext';
import { firestore } from '../firebase';

// Mock dependencies
jest.mock('../contexts/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  useHistory: () => ({
    push: jest.fn(),
  }),
  Link: ({ children }) => <div>{children}</div>,
}));

// Mock Firebase
jest.mock('../firebase', () => ({
  firestore: {
    collection: jest.fn(),
  },
  functions: {},
}));

// Mock PostCard to avoid rendering complex children
jest.mock('./PostCard', () => () => <div>PostCard Mock</div>);

describe('Dashboard Component', () => {
  beforeEach(() => {
    useAuth.mockReturnValue({
      currentUser: { email: 'test@example.com' },
      logout: jest.fn(),
    });

    // Setup firestore mock chain
    const mockGet = jest.fn();
    const mockCollection2 = jest.fn(() => ({ get: mockGet }));
    const mockDoc = jest.fn(() => ({ collection: mockCollection2 }));
    firestore.collection.mockReturnValue({
        doc: mockDoc
    });

    // Mock successful data fetch
    mockGet.mockResolvedValue({
      forEach: (callback) => {
        callback({ id: '1', data: () => ({ title: 'Test Post', img_url: 'http://test.com/img.jpg', price: '100', priority: 'High', time: 'Now', location: 'Here' }) });
        callback({ id: '2', data: () => ({ title: 'Test Post 2', img_url: 'http://test.com/img2.jpg', price: '200', priority: 'Low', time: 'Later', location: 'There' }) });
      }
    });
  });

  it('renders and fetches data', async () => {
    const { getAllByText } = render(<Dashboard />);

    await wait(() => {
        expect(getAllByText('PostCard Mock').length).toBe(2);
    });
  });
});
