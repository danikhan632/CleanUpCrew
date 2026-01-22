import React from 'react';
import { render } from '@testing-library/react';
import PostCard from './PostCard';
import '@testing-library/jest-dom/extend-expect';

// Mock LazyLoadImage
jest.mock('react-lazy-load-image-component', () => ({
  LazyLoadImage: ({ src, alt }) => <img src={src} alt={alt} />,
}));

// Mock MUI components
jest.mock('@mui/material/Box', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/Card', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/CardActions', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/CardContent', () => ({ children }) => <div>{children}</div>);
jest.mock('@mui/material/Button', () => ({ children }) => <button>{children}</button>);
jest.mock('@mui/material/Typography', () => ({ children }) => <div>{children}</div>);

test('PostCard renders correctly', () => {
  const mockData = {
    id: '123',
    price: '$100',
    priority: 'High',
    data: {
      title: 'Test Title',
      img_url: 'http://example.com/image.jpg',
      location: 'Test Location',
      time: 'Now'
    }
  };

  const { getAllByText, getByText } = render(<PostCard data={mockData} />);

  // Title appears twice
  expect(getAllByText('Test Title')).toHaveLength(2);
  // Use regex for price because it shares a container with other text
  expect(getByText(/\$100/)).toBeInTheDocument();
  // Location is stringified
  expect(getByText(/"Test Location"/)).toBeInTheDocument();
});
