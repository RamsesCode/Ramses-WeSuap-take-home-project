import React, { useState, useEffect } from 'react';
import { MATCHES } from './Home.jsx';
import '../styles/ProfileStyles.css';

export default function Liked() {
  const [likedMatchIds, setLikedMatchIds] = useState(() => {
    const saved = localStorage.getItem('likedMatches');
    return saved ? JSON.parse(saved) : [];
  });

  // Listen for storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('likedMatches');
      setLikedMatchIds(saved ? JSON.parse(saved) : []);
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check on mount and set up interval to check for changes
    const interval = setInterval(() => {
      const saved = localStorage.getItem('likedMatches');
      const current = saved ? JSON.parse(saved) : [];
      if (JSON.stringify(current) !== JSON.stringify(likedMatchIds)) {
        setLikedMatchIds(current);
      }
    }, 500);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [likedMatchIds]);

  const likedMatches = MATCHES.filter(match => likedMatchIds.includes(match.id));

  const handleRemove = (matchId) => {
    const updated = likedMatchIds.filter(id => id !== matchId);
    localStorage.setItem('likedMatches', JSON.stringify(updated));
    setLikedMatchIds(updated);
  };

  return (
    <div className="profile-container">
      <h1 className="page-title">Liked Matches</h1>
      
      <div className="profile-section">
        <div className="section-header">
          <h2 className="section-title">People You've Liked</h2>
        </div>
        {likedMatches.length === 0 ? (
          <p className="empty-message">No liked matches yet. Go to the home page and like someone!</p>
        ) : (
          <div className="matches-grid">
            {likedMatches.map((match) => (
              <div key={match.id} className="match-card">
                <div className="match-image">
                  <img src={match.image} alt={match.name} />
                </div>
                <h3 className="match-name">{match.name}</h3>
                <div className="match-details">
                  <div className="match-section">
                    <h4>Skills</h4>
                    <div className="items-list">
                      {match.skills.map((skill, index) => (
                        <span key={index} className="list-item">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="match-section">
                    <h4>Assets</h4>
                    <div className="items-list">
                      {match.assets.map((asset, index) => (
                        <span key={index} className="list-item">{asset}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <button 
                  className="remove-button"
                  onClick={() => handleRemove(match.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
