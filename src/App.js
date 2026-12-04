
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <p>This is the Home page.</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About Us</h1>
      <p>This is the About page.</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>This is the Contact page.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>React Router Navigation</h1>

        <nav>
          <Link to="/">Home</Link> {" | "}
          <Link to="/about">About</Link> {" | "}
          <Link to="/contact">Contact</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
