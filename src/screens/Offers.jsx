import React, { useState, useEffect } from 'react';
import { MATCHES } from './Home.jsx';
import '../styles/ProfileStyles.css';

export default function Offers() {
  const [offerMatchIds, setOfferMatchIds] = useState(() => {
    const saved = localStorage.getItem('sentOffers');
    return saved ? JSON.parse(saved) : [];
  });

  const [receivedOffers, setReceivedOffers] = useState(() => {
    const saved = localStorage.getItem('receivedOffers');
    return saved ? JSON.parse(saved) : [
      { 
        matchId: 4, // Chandler Bing
        message: "Hey! I'd love to collaborate on a data analytics project. I think my statistical analysis skills would complement your work perfectly!",
        status: 'pending' // pending, approved, rejected
      },
      { 
        matchId: 2, // Rachel Green
        message: "Hi! I'm interested in working together on a fashion tech startup. Your technical skills and my industry connections could be a great match!",
        status: 'pending'
      }
    ];
  });

  const [showChatModal, setShowChatModal] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Listen for storage changes for sent offers
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('sentOffers');
      setOfferMatchIds(saved ? JSON.parse(saved) : []);
    };

    window.addEventListener('storage', handleStorageChange);
    
    const interval = setInterval(() => {
      const saved = localStorage.getItem('sentOffers');
      const current = saved ? JSON.parse(saved) : [];
      if (JSON.stringify(current) !== JSON.stringify(offerMatchIds)) {
        setOfferMatchIds(current);
      }
    }, 500);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [offerMatchIds]);

  // Save received offers to localStorage
  useEffect(() => {
    localStorage.setItem('receivedOffers', JSON.stringify(receivedOffers));
  }, [receivedOffers]);

  const offerMatches = MATCHES.filter(match => offerMatchIds.includes(match.id));

  const handleRemove = (matchId) => {
    const updated = offerMatchIds.filter(id => id !== matchId);
    localStorage.setItem('sentOffers', JSON.stringify(updated));
    setOfferMatchIds(updated);
  };

  const handleApprove = (matchId) => {
    setReceivedOffers(prev => 
      prev.map(offer => 
        offer.matchId === matchId 
          ? { ...offer, status: 'approved' } 
          : offer
      )
    );
  };

  const handleReject = (matchId) => {
    setReceivedOffers(prev => prev.filter(offer => offer.matchId !== matchId));
  };

  const handleOpenChat = (matchId) => {
    const match = MATCHES.find(m => m.id === matchId);
    setSelectedChat(match);
    setShowChatModal(true);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // Show toast notification
      setToastMessage(`Message sent to ${selectedChat.name}: "${chatMessage}"`);
      setShowToast(true);
      setChatMessage('');
      setShowChatModal(false);
      
      // Auto-hide toast after 4 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }
  };

  return (
    <div className="profile-container">
      <h1 className="page-title">Offers</h1>
      
      {/* Sent Offers Section */}
      <div className="profile-section">
        <div className="section-header">
          <h2 className="section-title">Offers You've Sent</h2>
        </div>
        {offerMatches.length === 0 ? (
          <p className="empty-message">No offers sent yet. Go to the home page and send an offer!</p>
        ) : (
          <div className="matches-grid">
            {offerMatches.map((match) => (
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

      {/* Received Offers Section */}
      <div className="profile-section">
        <div className="section-header">
          <h2 className="section-title">Received Offers</h2>
        </div>
        {receivedOffers.length === 0 ? (
          <p className="empty-message">No received offers yet.</p>
        ) : (
          <div className="matches-grid">
            {receivedOffers.map((offer) => {
              const match = MATCHES.find(m => m.id === offer.matchId);
              if (!match) return null;
              
              return (
                <div key={offer.matchId} className="received-offer-card">
                  <div className="offer-badge">Wants to Collaborate</div>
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
                  <div className="offer-message">
                    <p>{offer.message}</p>
                  </div>
                  <div className="offer-actions">
                    {offer.status === 'approved' ? (
                      <>
                        <button className="offer-action-btn approved-btn" disabled>
                          ✓ Approved
                        </button>
                        <button className="offer-action-btn reject-btn-disabled" disabled>
                          Reject
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          className="offer-action-btn approve-btn"
                          onClick={() => handleApprove(match.id)}
                        >
                          Approve
                        </button>
                        <button 
                          className="offer-action-btn reject-btn"
                          onClick={() => handleReject(match.id)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    <button 
                      className="offer-action-btn chat-btn"
                      onClick={() => handleOpenChat(match.id)}
                    >
                      💬 Chat
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Chat Modal */}
      {showChatModal && selectedChat && (
        <div className="modal-overlay" onClick={() => setShowChatModal(false)}>
          <div className="modal-content chat-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Chat with {selectedChat.name}</h3>
            <div className="chat-area">
              <textarea
                className="chat-input"
                placeholder="Type your message..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                rows="6"
              />
            </div>
            <div className="modal-buttons">
              <button className="modal-button cancel" onClick={() => setShowChatModal(false)}>
                Cancel
              </button>
              <button className="modal-button add" onClick={handleSendMessage}>
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="toast-notification">
          <div className="toast-content">
            <span className="toast-icon">✓</span>
            <span className="toast-message">{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
