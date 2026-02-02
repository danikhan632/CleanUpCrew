import React from 'react';
import { render, waitForElement } from '@testing-library/react';
import Dashboard from './Dashboard';
import '@testing-library/jest-dom/extend-expect';

// Mock dependencies
jest.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    currentUser: { email: 'test@test.com' },
    logout: jest.fn(),
  }),
}));

jest.mock('react-router-dom', () => ({
  Link: () => <div>Link</div>,
  useHistory: () => ({
    push: jest.fn(),
  }),
}));

jest.mock('../firebase', () => ({
  firestore: {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn(() => Promise.resolve({
      forEach: (callback) => {
        callback({ id: '1', data: () => ({ title: 'Test Post 1', img_url: 'test1.jpg' }) });
        callback({ id: '2', data: () => ({ title: 'Test Post 2', img_url: 'test2.jpg' }) });
      }
    })),
  },
  functions: {},
}));

jest.mock('./CRUD_firestore', () => {
  return class {
    constructor() {}
    getdata() {}
  };
});

jest.mock('react-loading', () => () => <div>Loading...</div>);

jest.mock('./PostCard', () => () => <div>PostCard Component</div>);

test('renders Dashboard and fetches data', async () => {
  const { getByText, getAllByText } = render(<Dashboard />);

  // Initially loading
  expect(getByText('Loading...')).toBeInTheDocument();

  // Wait for data to load
  await waitForElement(() => getByText('Add Data'));

  // Verify "Add Data" button is present exactly once
  const addDataButtons = getAllByText('Add Data');
  expect(addDataButtons.length).toBe(1);

  // Verify we have 2 PostCard components (matching the mock)
  const postCards = getAllByText('PostCard Component');
  expect(postCards.length).toBe(2);
});
