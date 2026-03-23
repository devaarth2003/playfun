import React from 'react';

const GameCard = ({ index = 0, title, category, rating, price, oldPrice, imageUrl, discount }) => {
    return (
        <div
            className="game-card"
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <div
                className="card-image"
                style={{ backgroundImage: `url(${imageUrl})` }}
            >
                {discount && <span className="discount-badge">-{discount}%</span>}
            </div>
            <div className="card-details">
                <h4>{title}</h4>
                <div className="game-meta">
                    <span className="category">{category}</span>
                    <span className="rating">⭐ {rating}</span>
                </div>
                <div className="price-action">
                    <span className="price">
                        {oldPrice && <span className="old-price">${oldPrice}</span>}
                        {price === 0 ? 'Free' : `$${price}`}
                    </span>
                    <button className="btn-sm">{price === 0 ? 'Get' : 'Buy'}</button>
                </div>
            </div>
        </div>
    );
};

export default GameCard;
