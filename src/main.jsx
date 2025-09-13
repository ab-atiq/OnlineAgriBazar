import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./components/errorPage/errorPage.jsx";
import MainProductsPage from "./components/products/MainProductsPage.jsx";

const router = createBrowserRouter([
  {
    path: "/hello",
    element: <div>Hello world!</div>,
    errorElement: <ErrorPage />,
  },
  {
    path: "",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/products",
    element: <MainProductsPage />,
    errorElement: <ErrorPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
