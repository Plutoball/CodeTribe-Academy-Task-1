// Responsive nav bar component - assimilates HTML5

import { useState } from 'react';
import styles from './Navbar.module.css'; // local CSS file for styling
import logo from '../assets/logotype.svg';


declare module '*.css'; // TypeScript declaration for SVG imports

function Navbar() {
    const [showSearch, setShowSearch] = useState(false); // React hook to manage search visibility
    //const [showCart, setShowCart] = useState(false); // React hook to manage cart visibility
    const [searchQuery, setSearchQuery] = useState('');// React hook to manage search input

    return (
        <header className={styles.navbar}>
            <div className={styles.logo}>
                <img src={logo} alt="Coffelux Logo" />
            </div>

            <nav className={styles.navlinks}>
                <a href="#">Home</a>
                <a href="#">Menu</a>
                <a href="#">Blog</a>
                <a href="#">Contact</a>
            </nav>

            <div className={styles.searchArea}>
                <button
                    className={styles.searchIcon}   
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