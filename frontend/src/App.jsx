
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Loader from "./Loader";

// Lazy Imports
const Login = lazy(() => import("./Login"));
const Home = lazy(() => import("./Home"));
const PageNotFound = lazy(() => import("./Pagenotfound"));


const App = () => {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#fff",
            color: "#111",
            padding: "16px 20px",
            borderRadius: "16px",
            fontSize: "15px",
            fontWeight: "600",
            boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
            border: "1px solid #eee",
          },

          success: {
            style: {
              background: "#fff",
              color: "green",
              border: "1px solid #22c55e",
            },
            iconTheme: {
              primary: "green",
              secondary: "white",
            },
          },

          error: {
            style: {
              background: "#fff",
              color: "red",
              border: "1px solid #ef4444",
            },
            iconTheme: {
              primary: "red",
              secondary: "white",
            },
          },
        }}
      />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;