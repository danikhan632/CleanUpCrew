import React from 'react';
import { render, wait } from '@testing-library/react';
import Dashboard from './Dashboard';
import '@testing-library/jest-dom/extend-expect';

// Mock Firebase
jest.mock('../firebase', () => ({
  firestore: {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn().mockResolvedValue({
      forEach: (cb) => {
        cb({
          id: 'post-1',
          data: () => ({
            title: 'Test Post Title',
            img_url: 'https://example.com/image.jpg',
            price: '100',
            location: 'Test Location',
            time: 'Now',
            priority: 'High'
          })
        });
        cb({
            id: 'post-2',
            data: () => ({
              title: 'Test Post Title 2',
              img_url: 'https://example.com/image2.jpg',
              price: '200',
              location: 'Test Location 2',
              time: 'Later',
              priority: 'Low'
            })
          });
      }
    })
  },
  auth: {
    currentUser: { uid: 'test-user' }
  },
  functions: {}
}));

// Mock AuthContext
jest.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    currentUser: { email: 'test@example.com' },
    logout: jest.fn()
  })
}));

// Mock React Router
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({ push: jest.fn() }),
  Link: ({ children }) => <div>{children}</div>
}));

// Mock react-lazy-load-image-component to avoid IntersectionObserver issues
jest.mock('react-lazy-load-image-component', () => ({
  LazyLoadImage: ({ src, alt }) => <img src={src} alt={alt} />,
  trackWindowScroll: (component) => component
}));

// Mock PostCard to avoid Material UI dependency issues in tests
jest.mock('./PostCard', () => {
  return function DummyPostCard(props) {
    return <div data-testid="postcard">{props.data.data.title}</div>;
  };
});

describe('Dashboard Component', () => {
  it('renders posts after loading', async () => {
    const { getByText, getAllByText } = render(<Dashboard />);

    // Initial loading state might be visible, but we wait for data
    await wait(() => {
      expect(getByText('Test Post Title')).toBeInTheDocument();
      expect(getByText('Test Post Title 2')).toBeInTheDocument();
    });

    // Check if "Add Data" button is present (it renders for each item currently)
    expect(getAllByText('Add Data').length).toBe(2);
  });
});
