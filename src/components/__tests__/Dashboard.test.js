import React from 'react';
import { render, wait, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Dashboard from '../Dashboard';
import { firestore } from '../../firebase';
import { useAuth } from '../../contexts/AuthContext';
import { useHistory } from 'react-router-dom';

// Mocks
jest.mock('../../firebase', () => ({
  firestore: {
    collection: jest.fn(),
  },
  auth: {
    onAuthStateChanged: jest.fn(),
  }
}));

jest.mock('../../contexts/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  useHistory: jest.fn(),
  Link: ({ children }) => <div>{children}</div>
}));

jest.mock('react-loading', () => () => <div>Loading...</div>);

// Mock MUI and LazyLoadImage
jest.mock('@mui/material/Box', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/Card', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/CardActions', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/CardContent', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/Button', () => ({ children }) => <button>{children}</button>);
jest.mock('@mui/material/Typography', () => ({ children }) => <div>{children}</div>);
jest.mock('react-lazy-load-image-component', () => ({
  LazyLoadImage: (props) => <img {...props} alt="lazy" />,
  trackWindowScroll: (Component) => Component,
}));

// Mock CRUD_firestore to avoid "not a constructor" error if it's imported
jest.mock('../CRUD_firestore', () => {
  return function() {
    this.state = {};
    this.getdata = jest.fn();
    this.addData = jest.fn();
    this.getSize = jest.fn();
    this.getData = jest.fn();
  };
});

describe('Dashboard Component', () => {
  beforeEach(() => {
    cleanup();
    jest.clearAllMocks();
  });

  it('fetches data on mount and renders posts', async () => {
    // Setup Firestore mock
    const mockData = [
      { id: '1', data: () => ({ title: 'Post 1', img_url: 'url1', price: '$10', priority: 'High', location: 'loc1', time: 'time1' }) },
      { id: '2', data: () => ({ title: 'Post 2', img_url: 'url2', price: '$20', priority: 'Low', location: 'loc2', time: 'time2' }) },
    ];

    const mockGet = jest.fn().mockResolvedValue({
      forEach: (cb) => mockData.forEach(cb)
    });

    firestore.collection.mockReturnValue({
      doc: jest.fn().mockReturnValue({
        collection: jest.fn().mockReturnValue({
          get: mockGet
        })
      })
    });

    // Setup Auth mock
    useAuth.mockReturnValue({
      currentUser: { email: 'test@example.com' },
      logout: jest.fn()
    });

    // Setup History mock
    useHistory.mockReturnValue({
      push: jest.fn()
    });

    const { getByText, getAllByText } = render(<Dashboard />);

    // Initially loading
    expect(getByText('Loading...')).toBeInTheDocument();

    // Wait for data to load
    await wait(() => {
      expect(mockGet).toHaveBeenCalledTimes(1);
    });

    // Check if posts are rendered
    // "Add Data" button is rendered for each item? Yes.
    expect(getAllByText('Add Data').length).toBe(2);
    expect(getAllByText('Post 1').length).toBeGreaterThan(0);
    expect(getAllByText('Post 2').length).toBeGreaterThan(0);
  });
});
