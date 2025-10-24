import * as React from "react";
import * as ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Record from "./components/Record.jsx";
import RecordList from "./components/RecordList.jsx";
import "./index.css";

// Define the routes for the application
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Main App component
    children: [
      {
        path: "/",
      element: <RecordList />, // Component to list all records
      },
    ],
  },
  {
    path: "/create",
    element: <App />,
    children: [
      {
        path: "/create",
        element: <Record />, // Component to create a new record
      },
    ],
  },
  {
    path: "/edit/:id",
    element: <App />,
    children: [ // Nested route for editing a record
      {
        path: "/edit/:id",
        element: <Record />,
      },
    ],
  }
]); //end of route definitions

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode> 
);
