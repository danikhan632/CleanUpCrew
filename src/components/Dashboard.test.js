import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from './Dashboard';
import '@testing-library/jest-dom/extend-expect';

// Mock dependencies
jest.mock("../firebase", () => ({
  firestore: {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn().mockResolvedValue({
      forEach: (callback) => {
        // Mock one doc
        callback({
          id: 'test-doc-id',
          data: () => ({
            title: 'Test Post',
            img_url: 'http://example.com/image.jpg',
            price: '100',
            location: 'Test Location',
            time: 'Test Time'
          })
        });
      }
    })
  },
  functions: {}
}));

jest.mock("../contexts/AuthContext", () => ({
  useAuth: () => ({
    currentUser: { email: 'test@example.com' },
    logout: jest.fn()
  })
}));

jest.mock("react-router-dom", () => ({
  useHistory: () => ({
    push: jest.fn()
  }),
  Link: ({ children }) => <div>{children}</div>
}));

jest.mock("./CRUD_firestore", () => {
    return function() { return {}; };
});

jest.mock("react-loading", () => () => <div>Loading...</div>);

jest.mock("./PostCard", () => () => <div data-testid="postcard">PostCard Component</div>);

test('renders Dashboard and fetches data', async () => {
  const { getByText, findAllByTestId } = render(<Dashboard />);

  // Initially loading
  expect(getByText('Loading...')).toBeInTheDocument();

  // Wait for data
  const postcards = await findAllByTestId('postcard');
  expect(postcards.length).toBeGreaterThan(0);
});
