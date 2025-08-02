// Responsive nav bar component - assimilates HTML5

import { useState } from 'react';
//import './Navbar.css'; // local CSS file for styling

//declare module '*.css'; // TypeScript declaration for SVG imports

function Navbar() {
    const [showSearch, setShowSearch] = useState(false); // React hook to manage search visibility
    //const [showCart, setShowCart] = useState(false); // React hook to manage cart visibility
    const [searchQuery, setSearchQuery] = useState('');// React hook to manage search input

    return (
        <header className="navbar">
            <div className="logo">
                <img src="/assets/logotype.svg" alt="Coffelux Logo" />
            </div>

            <nav className="nav-links">
                <a href="#">Home</a>
                <a href="#">Menu</a>
                <a href="#">Blog</a>
                <a href="#">Contact</a>
            </nav>

            <div className="search-area">
                <button
                    className="search-icon"
                    onClick={() => setShowSearch(prev => !prev)}
                >
                    <img src="/assets/search-icon.svg" alt="Search" />
                </button>
                {showSearch && (
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                )}
            </div>
        </header>
    );


};

export default Navbar;