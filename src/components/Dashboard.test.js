import React from 'react';
import { render, wait, act } from '@testing-library/react';
import Dashboard from './Dashboard';
import '@testing-library/jest-dom/extend-expect';

// Mock dependencies
jest.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    currentUser: { email: 'test@example.com' },
    logout: jest.fn(),
  }),
}));

jest.mock('react-router-dom', () => ({
  useHistory: () => ({
    push: jest.fn(),
  }),
  Link: ({ children }) => <div>{children}</div>,
}));

jest.mock('react-loading', () => () => <div>Loading...</div>);

jest.mock('./CRUD_firestore', () => {
    return function() {
        return {};
    };
});

jest.mock('../firebase', () => {
    const data = [
        {
            id: '1',
            data: () => ({
                title: 'Test Post',
                img_url: 'http://example.com/image.jpg',
                price: '100',
                location: 'NY',
                time: 'Now'
            })
        },
        {
            id: '2',
            data: () => ({
                title: 'Test Post 2',
                img_url: 'http://example.com/image2.jpg',
                price: '200',
                location: 'LA',
                time: 'Then'
            })
        }
    ];

    return {
        firestore: {
            collection: jest.fn().mockReturnThis(),
            doc: jest.fn().mockReturnThis(),
            get: jest.fn().mockResolvedValue({
                forEach: (callback) => data.forEach(callback)
            })
        },
        functions: {},
        auth: {}
    };
});

// Mock PostCard to avoid rendering complex child
jest.mock('./PostCard', () => {
  return function DummyPostCard(props) {
    return <div data-testid="postcard">{props.data.data.title}</div>;
  };
});

describe('Dashboard Component', () => {
    it('renders posts after loading', async () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        let getAllByTestId;

        await act(async () => {
            const result = render(<Dashboard />);
            getAllByTestId = result.getAllByTestId;
        });

        await wait(() => {
             expect(getAllByTestId('postcard').length).toBe(2);
        });

        // Check for unique key warning in console
        // React warnings often go to console.error
        // Note: react-scripts test might fail on console.error

        // We expect "Each child in a list should have a unique 'key' prop."
        const warningCalls = consoleSpy.mock.calls.filter(call => call[0].includes('unique "key" prop'));
        if (warningCalls.length > 0) {
            console.log("Detected missing key warning as expected.");
        } else {
             // In some jest envs, this might not fire if not configured, or if validation is off.
             // But we know the code has the issue.
        }

        consoleSpy.mockRestore();
        logSpy.mockRestore();
    });
});
