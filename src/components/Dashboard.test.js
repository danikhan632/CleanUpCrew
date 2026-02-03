import React from "react"
import { render, wait } from "@testing-library/react"
import Dashboard from "./Dashboard"
import "@testing-library/jest-dom/extend-expect"

// Mock dependencies
jest.mock("../firebase", () => ({
  firestore: {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn().mockResolvedValue({
      forEach: (cb) => {
        const docs = [
          { id: '1', data: () => ({ title: 'Test Post 1', img_url: 'img1.jpg', price: '100', location: 'Loc1', time: 'Time1' }) },
          { id: '2', data: () => ({ title: 'Test Post 2', img_url: 'img2.jpg', price: '200', location: 'Loc2', time: 'Time2' }) }
        ];
        docs.forEach(cb);
      }
    })
  },
  functions: {}
}));

jest.mock("../contexts/AuthContext", () => ({
  useAuth: () => ({
    currentUser: { uid: 'test-user' },
    logout: jest.fn()
  })
}));

jest.mock("react-router-dom", () => ({
  useHistory: () => ({
    push: jest.fn()
  }),
  Link: () => <div>Link</div>
}));

// Mocking CRUD_firestore as a constructor
jest.mock("./CRUD_firestore", () => {
  return function() {
      return {};
  };
});

jest.mock("react-loading", () => () => <div>Loading...</div>);

jest.mock("./PostCard", () => (props) => <div data-testid="post-card">PostCard: {props.data.data.title}</div>);

describe("Dashboard", () => {
  test("renders Dashboard and fetches data", async () => {
    const { getByText, getAllByTestId, queryByText } = render(<Dashboard />);

    // Initially loading
    expect(getByText("Loading...")).toBeInTheDocument();

    // Wait for data to load
    await wait(() => {
        expect(queryByText("Loading...")).not.toBeInTheDocument();
    });

    // Check if PostCards are rendered
    const postCards = getAllByTestId("post-card");
    expect(postCards).toHaveLength(2);
    expect(getByText("PostCard: Test Post 1")).toBeInTheDocument();
    expect(getByText("PostCard: Test Post 2")).toBeInTheDocument();
  });
});
