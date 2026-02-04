import React from 'react';
import { render, wait } from '@testing-library/react';
import Dashboard from './Dashboard';
import { AuthProvider } from '../contexts/AuthContext';
import '@testing-library/jest-dom/extend-expect';

// Mock dependencies
jest.mock("react-router-dom", () => ({
  useHistory: () => ({
    push: jest.fn(),
  }),
  Link: ({ children }) => <div>{children}</div>,
}));

jest.mock("../contexts/AuthContext", () => ({
  useAuth: () => ({
    currentUser: { email: "test@example.com" },
    logout: jest.fn(),
  }),
}));

const mockGet = jest.fn().mockResolvedValue({
  forEach: (callback) => {
    callback({
      id: "test-id",
      data: () => ({ title: "Test Post", img_url: "http://example.com/img.jpg" }),
    });
  },
});

jest.mock("../firebase", () => ({
  firestore: {
    collection: () => ({
      doc: () => ({
        collection: () => ({
          get: mockGet,
        }),
      }),
    }),
  },
  functions: {},
}));

jest.mock("react-loading", () => () => <div data-testid="loading">Loading...</div>);

jest.mock("./CRUD_firestore", () => {
  return function() {
    return {};
  };
});

jest.mock("./PostCard", () => () => <div data-testid="post-card">PostCard</div>);

describe('Dashboard Component', () => {
  test('renders loading state initially then displays data', async () => {
    const { getByTestId, queryByTestId } = render(<Dashboard />);

    // Check loading state
    expect(getByTestId('loading')).toBeInTheDocument();

    // Wait for data to load
    await wait(() => {
        expect(queryByTestId('loading')).not.toBeInTheDocument();
    });

    // Check if PostCard is rendered
    expect(getByTestId('post-card')).toBeInTheDocument();
  });
});
