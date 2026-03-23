import React from 'react';
import { SearchIcon, BellIcon, MenuIcon } from './Icons';

const Header = ({ onMenuClick, searchTerm, setSearchTerm }) => {
    return (
        <header className="top-header">
            <div className="header-left">
                <button className="mobile-menu-btn" aria-label="Toggle menu" onClick={onMenuClick}>
                    <MenuIcon />
                </button>
                <div className="search-bar">
                    <span className="search-icon"><SearchIcon /></span>
                    <input
                        type="text"
                        placeholder="Search for games..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="user-actions">
                <button className="notif-btn" aria-label="Notifications">
                    <BellIcon /><span className="badgedot"></span>
                </button>
                <button className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', borderRadius: '10px' }}>
                    Sign Up
                </button>
            </div>
        </header>
    );
};

export default Header;
