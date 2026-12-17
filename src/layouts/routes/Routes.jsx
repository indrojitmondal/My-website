import React from "react";
import * as ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom";

import Main from "../Main";

import Home from "../../pages/Home/Home";
import About from "../../pages/About/About";
import Projects from "../../pages/Projects/Projects";
import Services from "../../pages/Services/Services";
import Blogs from "../../pages/Blogs/Blogs";
import Contact from "../../pages/Contact/Contact";

import MyDocuments from "../../pages/MyDocuments/MyDocuments";
import DocumentsDashboard from "../../pages/MyDocuments/DocumentsDashboard";


// Protected Route
const ProtectedRoute = ({ children }) => {
  const isAuthenticated =
    localStorage.getItem("documentsAuth") === "true";

  if (!isAuthenticated) {
    return <Navigate to="/myDocuments" replace />;
  }

  return children;
};


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [

      {
        path: "",
        element: <Home />,
      },

      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/projects",
        element: <Projects />,
      },

      {
        path: "/services",
        element: <Services />,
      },

      {
        path: "/blogs",
        element: <Blogs />,
      },

      {
        path: "/contact",
        element: <Contact />,
      },

      // My Documents Login Page
      {
        path: "/myDocuments",
        element: <MyDocuments />,
      },

      
     

    ],
  },
]);