import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import ReservePage from "./pages/Reserve";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/reserve/:id", element: <ReserveRoute /> },
]);

function ReserveRoute() {
  const id = location.pathname.split("/").pop() as string;
  return <ReservePage vehicleId={id} onCancel={() => history.back()} />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
