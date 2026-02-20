import React, { useState, useEffect } from 'react';
import './styles.css';



function Header({ onMenuToggle, isMobileMenuOpen }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">LOGOTYPE</div>

        <nav className="desktop-menu">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <div className="mobile-hamburger" onClick={onMenuToggle}>
          {isMobileMenuOpen ? "✖" : "☰"}
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ isOpen, onClose }) {
  return isOpen ? (
    <div className='mobile-menu-overlay' onClick={onClose}>
      <div className='mobile-menu' onClick={(e) => e.stopPropagation()}>
        <ul><li>Home</li><li>About</li><li>Contact</li></ul>
      </div>
    </div>
  ) : null;
}

function PostCard({ post, onClick }) {
  return (
    <div className="post-card" onClick={() => onClick(post)}>
      <div className="image-wrapper">
        <img
          src={post.image}
          srcSet={`${post.image2x} 2x`}
          alt={post.title}
        />
      </div>

      <div className="post-content">
        <span className="post-category">Lifestyle</span>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
      </div>
    </div>
  );
}

function PostList({ posts, onPostClick }) {
  const [search, setSearch] = useState('');
  const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
 return (
  <div className="posts-section">
    <div className="container">
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="posts-grid">
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} onClick={onPostClick} />
        ))}
      </div>
    </div>
  </div>
);
}

function PostPopup({ post, onClose }) {
  if (!post) return null;
  return (
    <div className='popup-overlay' onClick={onClose}>
      <div className='popup-content' onClick={(e) => e.stopPropagation()}>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    useEffect(() => {
    fetch('/data.json')          // <-- здесь указываем путь от public
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);


  return (
    <>
      <Header onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} isMobileMenuOpen={mobileMenuOpen} />
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <main>
        <PostList posts={posts} onPostClick={setSelectedPost} />
        <PostPopup post={selectedPost} onClose={() => setSelectedPost(null)} />
      </main>
    </>
  );
}

export default App;