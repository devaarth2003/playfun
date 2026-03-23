import React, { useState } from 'react';
import GameCard from './GameCard';

const GamesSection = ({ title, games, hasTabs }) => {
    const [activeTab, setActiveTab] = useState('Top Paid');
    const tabs = ['Top Paid', 'Top Free', 'New Releases'];

    let displayedGames = games;

    if (hasTabs) {
        if (activeTab === 'Top Paid') {
            displayedGames = games.filter(g => g.price > 0).sort((a, b) => b.rating - a.rating);
        } else if (activeTab === 'Top Free') {
            displayedGames = games.filter(g => g.price === 0).sort((a, b) => b.rating - a.rating);
        } else if (activeTab === 'New Releases') {
            displayedGames = games.filter(g => g.isNew);
        }
    }

    return (
        <section className="games-section" style={{ marginTop: hasTabs ? '0' : '3rem' }}>
            <div className="section-header">
                <h3>{title}</h3>
                {hasTabs ? (
                    <div className="section-tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                className={`tab ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                ) : null}
            </div>

            {displayedGames.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                    <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>No games found.</p>
                    <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Try adjusting your filters or search terms.</p>
                </div>
            ) : (
                <div className="games-grid">
                    {displayedGames.map((game, i) => (
                        <GameCard
                            key={game.id}
                            index={i}
                            title={game.title}
                            category={game.category}
                            rating={game.rating}
                            price={game.price}
                            oldPrice={game.oldPrice}
                            imageUrl={game.imageUrl}
                            discount={game.discount}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default GamesSection;
