import './App.css';
import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import Gallery from './components/Gallery';
import GalleryItem from './components/GalleryItem';
import Homepage from './components/Homepage';

function App() {
  return (
    <HashRouter>
      <div className="page">
        <header className="header">
          <div className="header-inner">
            <Link to="/">Home</Link>
            <nav className="main-nav" aria-label="Main navigation">
              <Link to="/about">About</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:photoId" element={<GalleryItem />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer className="footer container">© 2026 Kelly Hills</footer>
      </div>
    </HashRouter>
  );
}

export default App;
