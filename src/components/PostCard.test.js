import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import PostCard from './PostCard';

// Mock LazyLoadImage
jest.mock('react-lazy-load-image-component', () => ({
  LazyLoadImage: (props) => <img {...props} alt="test-img" />,
  trackWindowScroll: (component) => component,
}));

// Mock MUI components
jest.mock('@mui/material/Box', () => (props) => <div {...props} />);
jest.mock('@mui/material/Card', () => (props) => <div {...props} />);
jest.mock('@mui/material/CardActions', () => (props) => <div {...props} />);
jest.mock('@mui/material/CardContent', () => (props) => <div {...props} />);
jest.mock('@mui/material/Button', () => (props) => <button {...props} />);
jest.mock('@mui/material/Typography', () => (props) => <p {...props} />);

test('renders PostCard with data', () => {
  const mockData = {
    data: {
      title: 'Test Title',
      img_url: 'http://example.com/img.jpg',
      location: 'Test Location',
      time: 'Test Time'
    },
    price: '100',
    priority: 'High'
  };

  const { getAllByText, getByText } = render(<PostCard data={mockData} />);
  expect(getAllByText('Test Title').length).toBeGreaterThan(0);
  expect(getByText(/100/)).toBeInTheDocument();
});
