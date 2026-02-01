import React from 'react';
import { render } from '@testing-library/react';
import PostCard from './PostCard';
import '@testing-library/jest-dom/extend-expect';

// Mock MUI components
jest.mock('@mui/material/Box', () => (props) => <div data-testid="mock-box">{props.children}</div>);
jest.mock('@mui/material/Card', () => (props) => <div data-testid="mock-card">{props.children}</div>);
jest.mock('@mui/material/CardActions', () => (props) => <div data-testid="mock-card-actions">{props.children}</div>);
jest.mock('@mui/material/CardContent', () => (props) => <div data-testid="mock-card-content">{props.children}</div>);
jest.mock('@mui/material/Button', () => (props) => <button data-testid="mock-button">{props.children}</button>);
jest.mock('@mui/material/Typography', () => (props) => <div data-testid="mock-typography">{props.children}</div>);

// Mock LazyLoadImage
jest.mock('react-lazy-load-image-component', () => ({
  LazyLoadImage: ({ src, alt, width, height }) => <img src={src} alt={alt} width={width} height={height} />,
  trackWindowScroll: (component) => component,
}));

test('renders PostCard with data', () => {
  const dataIn = {
    id: 'test-id',
    data: {
      title: 'Test Title',
      img_url: 'http://example.com/image.jpg',
      location: 'Test Location',
      time: 'Test Time'
    }
  };

  const { getAllByText, getByTestId } = render(<PostCard data={dataIn} />);

  // The title appears twice in the component
  expect(getAllByText('Test Title').length).toBeGreaterThan(0);
  expect(getByTestId('mock-card')).toBeInTheDocument();
});
