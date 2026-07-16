import React, { useState } from "react";
import "./App.css";

const App = () => {

  const correctEmail = "gautam.unish007@gmail.com";
  const correctPassword = "@Everest123";

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeSection, setActiveSection] = useState("Home");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === correctEmail && password === correctPassword) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Email or Password");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  const blogs = [
    {
      id: 1,
      title: "Chapter Number One: Introduction To Blogging",
      content:
        "This is the first content for my first blog. I started my blogging journey while doing my internship.",
      date: "2025-09-01",
    },
    {
      id: 2,
      title: "Chapter Number Two: Lists Of Projects Done By The Administrator",
      content:
        "To Do List Application, Weather Application, Advanced Student Record System, Dynamic Blog and Gallery Viewer.",
      date: "2025-09-02",
    },
  ];

  const pictures = [
    {
      id: 1,
      title: "Beautiful Landscape",
      url: "https://picsum.photos/id/1018/400/200",
      description: "Beautiful sunset view over mountains.",
      date: "2025-08-28",
    },
    {
      id: 2,
      title: "City Skyline",
      url: "https://picsum.photos/id/1015/400/200",
      description: "Night city skyline view.",
      date: "2025-08-30",
    },
  ];

  if (!isLoggedIn) {
    return (
      <div className="loginContainer">
        <div className="loginCard">
          <h2>Dynamic Blog & Gallery Viewer</h2>

          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  const Header = () => (
    <header className="header">
      {["Home", "Contact Us", "Blog", "Pictures"].map((section) => (
        <button
          key={section}
          onClick={() => setActiveSection(section)}
          className={activeSection === section ? "activeBtn" : ""}
        >
          {section}
        </button>
      ))}
      <button className="logoutBtn" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );

  const Home = () => (
    <div className="content">
      <h1>Dynamic Blog And Gallery Viewer</h1>
      <p>
        UX Qode is a dynamic software development company based in Lalitpur,
        Nepal delivering modern digital solutions.
      </p>
    </div>
  );

  const ContactUs = () => (
    <div className="content">
      <h2>Contact Us</h2>
      <p>Email: gautam.unish007@gmail.com</p>
      <p>Phone: +977-9843084548</p>
    </div>
  );

  const Blog = () => (
    <div className="content">
      <h2>Blog Posts</h2>
      {blogs.map((blog) => (
        <div key={blog.id} className="blogCard">
          <h3>{blog.title}</h3>
          <small>{blog.date}</small>
          <p>{blog.content}</p>
        </div>
      ))}
    </div>
  );

  const Pictures = () => (
    <div className="content">
      <h2>Picture Gallery</h2>

      <div className="gallery">
        {pictures.map((pic) => (
          <div key={pic.id} className="pictureCard">
            <img src={pic.url} alt={pic.title} />
            <h3>{pic.title}</h3>
            <p>{pic.description}</p>
            <small>{pic.date}</small>
          </div>
        ))}
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="footer">
      <p>© 2025 UX Qode | Dynamic Blog & Gallery Viewer</p>
    </footer>
  );

  return (
    <div className="app">
      <Header />

      <div className="mainContent">
        {activeSection === "Home" && <Home />}
        {activeSection === "Contact Us" && <ContactUs />}
        {activeSection === "Blog" && <Blog />}
        {activeSection === "Pictures" && <Pictures />}
      </div>

      <Footer />
    </div>
  );
};

export default App;
