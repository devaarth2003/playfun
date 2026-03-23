import React from 'react';
import { HomeIcon, HeartIcon, LibraryIcon, DownloadIcon, SwordIcon, ShieldIcon, TargetIcon, CarIcon, UsersIcon, BallIcon, PuzzleIcon, BuildingIcon, MapIcon, SettingsIcon, HelpIcon } from './Icons';

const Sidebar = ({ isOpen, setSidebarOpen, activeCategory, setActiveCategory, setSearchTerm }) => {

    const handleNavClick = (category) => {
        setActiveCategory(category);
        setSearchTerm(''); // Clear search when navigating
        if (window.innerWidth <= 768) {
            setSidebarOpen(false);
        }
    };

    const getCategoryIcon = (cat) => {
        switch (cat) {
            case 'Action': return <SwordIcon />;
            case 'RPG': return <ShieldIcon />;
            case 'Strategy': return <TargetIcon />;
            case 'Racing': return <CarIcon />;
            case 'Multiplayer': return <UsersIcon />;
            case 'Sports': return <BallIcon />;
            case 'Puzzle': return <PuzzleIcon />;
            case 'Simulation': return <BuildingIcon />;
            case 'Adventure': return <MapIcon />;
            default: return null;
        }
    };

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)}></div>
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="logo cursor-pointer" style={{ cursor: 'pointer' }} onClick={() => handleNavClick('Home')}>
                    <div className="logo-icon"></div>
                    <h1>play<span>fun</span></h1>
                </div>

                <nav className="side-nav">
                    <ul style={{ marginBottom: '2rem' }}>
                        <li className={activeCategory === 'Home' ? 'active' : ''} onClick={() => handleNavClick('Home')}>
                            <a><span className="icon"><HomeIcon /></span> <span className="nav-text">Home</span></a>
                        </li>
                        <li className={activeCategory === 'Favorites' ? 'active' : ''} onClick={() => handleNavClick('Favorites')}>
                            <a><span className="icon"><HeartIcon /></span> <span className="nav-text">Favorites</span></a>
                        </li>
                        <li className={activeCategory === 'Library' ? 'active' : ''} onClick={() => handleNavClick('Library')}>
                            <a><span className="icon"><LibraryIcon /></span> <span className="nav-text">Library</span></a>
                        </li>
                        <li className={activeCategory === 'Downloads' ? 'active' : ''} onClick={() => handleNavClick('Downloads')}>
                            <a><span className="icon"><DownloadIcon /></span> <span className="nav-text">Downloads</span></a>
                        </li>
                    </ul>

                    <div className="nav-section-title">CATEGORIES</div>
                    <ul>
                        {['Action', 'RPG', 'Strategy', 'Racing', 'Multiplayer', 'Sports', 'Puzzle', 'Simulation', 'Adventure'].map(cat => (
                            <li key={cat} className={activeCategory === cat ? 'active' : ''} onClick={() => handleNavClick(cat)}>
                                <a>
                                    <span className="icon">{getCategoryIcon(cat)}</span>
                                    <span className="nav-text">{cat}</span>
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-section-title" style={{ marginTop: '2rem' }}>SETTINGS</div>
                    <ul>
                        <li className={activeCategory === 'Settings' ? 'active' : ''} onClick={() => handleNavClick('Settings')}>
                            <a><span className="icon"><SettingsIcon /></span> <span className="nav-text">Settings</span></a>
                        </li>
                        <li className={activeCategory === 'Help' ? 'active' : ''} onClick={() => handleNavClick('Help')}>
                            <a><span className="icon"><HelpIcon /></span> <span className="nav-text">Help & Support</span></a>
                        </li>
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
