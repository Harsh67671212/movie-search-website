import React, { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Player from "./components/Player";

const backgrounds = ["/movi1.jpg", "/movi2.jpg", "/movi3.jpg","/movi4.jpg","/movi5.jpg"];

const Layout = ({ children }) => {
  const [bgImage, setBgImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgImage((prev) => (prev + 1) % backgrounds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* ✅ Background Slideshow */}
      {backgrounds.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`background ${index}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === bgImage ? "opacity-100" : "opacity-0"
          } brightness-35`}
        />
      ))}

      {/* ✅ Content (Navbar + Page) */}
      <div className="relative z-10">
        <Navbar />
        <div className="px-6">{children}</div>
      </div>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: "/about",
    element: (
      <Layout>
        <About />
      </Layout>
    ),
  },
  {
    path: "/contact",
    element: (
      <Layout>
        <Contact />
      </Layout>
    ),
  },
  {
    path: "/player",
    element: (
      <Layout>
        <Player />
      </Layout>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
