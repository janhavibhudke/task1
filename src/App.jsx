import React from "react";
import './App.css';
import logo from './assets/logo.webp';
import movie1 from './assets/movie1.webp';
import movie2 from './assets/movie2.webp';

function App() {
  return (
    <div className="App">

      {/* Header */}
      <header className="header">
        <img src={logo} alt="Logo" className="logo" />
        <nav>
          <ul className="nav-links">
            <li>Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>My List</li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Unlimited Movies, TV Shows, and More</h1>
        <p>Watch anywhere. Cancel anytime.</p>
        <button className="btn">Get Started</button>
      </section>

      {/* Featured Movies Section */}
      <section className="featured-section">
        <div className="featured-card">
          <img src={movie1} alt="Movie 1" className="featured-img" />
          <h2>Featured Movie 1</h2>
          <p>Enjoy this amazing movie with thrilling scenes and unforgettable characters. Stream now in HD.</p>
        </div>
        <div className="featured-card">
          <img src={movie2} alt="Movie 2" className="featured-img" />
          <h2>Featured Movie 2</h2>
          <p>Dive into the adventure and explore a world of excitement and drama. Watch it anytime, anywhere.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p><h3>© 2025 Designed by Janhavi</h3></p>
      </footer>
    </div>
  );
}

export default App;
