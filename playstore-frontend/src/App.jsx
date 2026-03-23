import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FeaturedBanner from './components/FeaturedBanner';
import GamesSection from './components/GamesSection';
import { gamesData } from './data/mockGames';
import { SettingsIcon, HelpIcon, HeartIcon, BuildingIcon, LibraryIcon, DownloadIcon } from './components/Icons';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Home');
  const [searchTerm, setSearchTerm] = useState('');

  // Static non-game pages array
  const nonGameCategories = ['Favorites', 'Library', 'Downloads', 'Settings', 'Help'];

  // Filter logic
  let displayedGames = gamesData;

  // 1. Filter by Search
  if (searchTerm) {
    displayedGames = displayedGames.filter(g =>
      g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  } else if (!nonGameCategories.includes(activeCategory) && activeCategory !== 'Home') {
    // 2. Filter by Category
    displayedGames = displayedGames.filter(g => g.category === activeCategory);
  }

  const getEmptyStateIcon = (cat) => {
    switch (cat) {
      case 'Settings': return <SettingsIcon width="64" height="64" />;
      case 'Help': return <HelpIcon width="64" height="64" />;
      case 'Favorites': return <HeartIcon width="64" height="64" />;
      case 'Library': return <LibraryIcon width="64" height="64" />;
      case 'Downloads': return <DownloadIcon width="64" height="64" />;
      default: return <BuildingIcon width="64" height="64" />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        isOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        setSearchTerm={setSearchTerm}
      />

      <main className="main-content">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* The key prop forces React to unmount and remount this div, triggering the CSS animation! */}
        <div key={activeCategory + searchTerm} className="page-transition-enter">

          {searchTerm === '' && activeCategory === 'Home' && <FeaturedBanner />}

          {searchTerm ? (
            <GamesSection title={`Search Results: "${searchTerm}"`} games={displayedGames} hasTabs={false} />
          ) : nonGameCategories.includes(activeCategory) ? (
            <div style={{ padding: '4rem 2rem', textAlign: 'center', color: '#94a3b8', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-color)' }}>
                {getEmptyStateIcon(activeCategory)}
              </div>
              <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#fff' }}>{activeCategory} is empty</p>
              <p style={{ fontSize: '1rem', marginTop: '0.8rem' }}>This section is currently under development.</p>
            </div>
          ) : activeCategory !== 'Home' ? (
            <GamesSection title={`${activeCategory} Games`} games={displayedGames} hasTabs={false} />
          ) : (
            <>
              <GamesSection title="Top Charts" games={displayedGames} hasTabs={true} />
              <GamesSection title="Recommended For You" games={displayedGames.filter(g => g.isNew)} hasTabs={false} />
            </>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
