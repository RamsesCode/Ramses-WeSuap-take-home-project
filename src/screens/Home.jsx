import React, { useState, useRef, useMemo, useEffect } from 'react';
import '../styles/HomeStyles.css';

export const MATCHES = [
  { id: 1, name: "Ross Geller", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3AqHWXSqU-8V3ddShSkN0p1a9pLGGQ9HFZd3lmU_X8RzZQVVsXKU5bB7EuYhCB-CogjNUas3etsiLQ0p6DH3YMFYkQR7kmHfseUT16w&s=10", skills: ["Paleontologist", "Professor", "Researcher"], assets: ["Museum of Natural History", "NYU Teaching Position"] },
  { id: 2, name: "Rachel Green", image: "https://miro.medium.com/1*hkddTclrNojFsCrTW-aq-A.jpeg", skills: ["Fashion Design", "Retail Management", "Marketing"], assets: ["Ralph Lauren", "Bloomingdales"] },
  { id: 3, name: "Monica Geller", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ4WWMqyVPvEXqgIZRAhbpiUBthKNXyTcWwA&s", skills: ["Professional Chef", "Restaurant Management", "Catering"], assets: ["Javu Restaurant", "Alessandro's"] },
  { id: 4, name: "Chandler Bing", image: "https://miro.medium.com/v2/resize:fit:1400/1*CsD_hcba1PuLqP_bOueGQg.jpeg", skills: ["Data Analysis", "Statistical Analysis", "IT Management"], assets: ["Corporate Executive", "Advertising Agency"] },
  { id: 5, name: "Joey Tribbiani", image: "https://i.pinimg.com/736x/b3/a1/fd/b3a1fd9dcf8fd2c45286207665aa0fc6.jpg", skills: ["Acting", "Commercial Performance", "Theater"], assets: ["Days of Our Lives", "Broadway Shows"] },
  { id: 6, name: "Phoebe Buffay", image: "https://upload.wikimedia.org/wikipedia/en/f/f6/Friendsphoebe.jpg", skills: ["Musician", "Massage Therapy", "Songwriting"], assets: ["Central Perk Performer", "Massage Clientele"] }
];

// Fisher-Yates shuffle algorithm
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Home() {
  // Shuffle matches on component mount
  const shuffledMatches = useMemo(() => shuffleArray(MATCHES), []);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedMatches, setLikedMatches] = useState(() => {
    const saved = localStorage.getItem('likedMatches');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [sentOffers, setSentOffers] = useState(() => {
    const saved = localStorage.getItem('sentOffers');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerMessage, setOfferMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const carouselRef = useRef(null);

  // Save to localStorage whenever liked matches or sent offers change
  useEffect(() => {
    localStorage.setItem('likedMatches', JSON.stringify([...likedMatches]));
  }, [likedMatches]);

  useEffect(() => {
    localStorage.setItem('sentOffers', JSON.stringify([...sentOffers]));
  }, [sentOffers]);

  const currentMatch = shuffledMatches[currentIndex];

  const scrollToIndex = (index) => {
    if (carouselRef.current) {
      const items = carouselRef.current.children;
      if (items[index]) {
        items[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
    setCurrentIndex(index);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % shuffledMatches.length;
    scrollToIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + shuffledMatches.length) % shuffledMatches.length;
    scrollToIndex(prevIndex);
  };

  const handleLike = () => {
    const newLikedMatches = new Set(likedMatches);
    if (newLikedMatches.has(currentMatch.id)) {
      newLikedMatches.delete(currentMatch.id);
    } else {
      newLikedMatches.add(currentMatch.id);
    }
    setLikedMatches(newLikedMatches);
  };

  const handleIgnore = () => {
    handleNext();
  };

  const handleOpenOfferModal = () => {
    setShowOfferModal(true);
    setOfferMessage('');
  };

  const handleSubmitOffer = () => {
    if (offerMessage.trim()) {
      setIsSubmitting(true);
      
      // Simulate submission animation
      setTimeout(() => {
        const newSentOffers = new Set(sentOffers);
        newSentOffers.add(currentMatch.id);
        setSentOffers(newSentOffers);
        setShowOfferModal(false);
        setOfferMessage('');
        setIsSubmitting(false);
      }, 600);
    }
  };

  const handleCancelOffer = () => {
    setShowOfferModal(false);
    setOfferMessage('');
  };

  const isLiked = likedMatches.has(currentMatch.id);
  const isOfferSent = sentOffers.has(currentMatch.id);

  return (
    <div className="home-container">
      <div className="home-header">
        <h1 className="welcome-title">Welcome</h1>
        <p className="matches-subtitle">You have new Matches</p>
      </div>

      <div className="carousel-wrapper">
        <button className="nav-btn nav-btn-prev" onClick={handlePrev} aria-label="Previous">
          ❮
        </button>

        <div className="carousel" ref={carouselRef}>
          {shuffledMatches.map((match, index) => (
            <div 
              key={match.id} 
              className={`carousel-item ${index === currentIndex ? 'active' : ''}`}
            >
              <div className="card-img">
                {match.image ? (
                  <img src={match.image} alt={match.name} />
                ) : (
                  <div className="img-placeholder">
                    <span>{match.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                )}
              </div>
              <h2 className="card-name">{match.name}</h2>
              <div className="card-details">
                <div className="detail-section">
                  <h3>Skills</h3>
                  <div className="tags">
                    {match.skills.map((skill, idx) => (
                      <span key={idx} className="tag tag-skill">{skill}</span>
                    ))}
                  </div>
                </div>
                <div className="detail-section">
                  <h3>Assets</h3>
                  <div className="tags">
                    {match.assets.map((asset, idx) => (
                      <span key={idx} className="tag tag-asset">{asset}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="nav-btn nav-btn-next" onClick={handleNext} aria-label="Next">
          ❯
        </button>
      </div>

      <div className="action-buttons">
        <button 
          className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          {isLiked ? 'Liked' : 'Like'}
        </button>

        <button 
          className={`action-btn offer-btn ${isOfferSent ? 'sent' : ''}`}
          onClick={isOfferSent ? null : handleOpenOfferModal}
        >
          {isOfferSent ? '✓ Offer Sent' : 'Send Offer'}
        </button>
      </div>

      <div className="match-counter">
        {currentIndex + 1} / {MATCHES.length}
      </div>

      {/* Offer Modal */}
      {showOfferModal && (
        <div className="modal-overlay" onClick={handleCancelOffer}>
          <div className="modal-content offer-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Send Offer to {currentMatch.name}</h3>
            <p className="modal-subtitle">Explain what you're offering for this collaboration</p>
            <div className="offer-input-area">
              <textarea
                className="offer-input"
                placeholder="Example: I'd like to collaborate on a project combining our skills. I can offer my expertise in..."
                value={offerMessage}
                onChange={(e) => setOfferMessage(e.target.value)}
                rows="6"
              />
            </div>
            <div className="modal-buttons">
              <button 
                className="modal-button cancel" 
                onClick={handleCancelOffer}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button 
                className={`modal-button submit ${isSubmitting ? 'submitting' : ''}`}
                onClick={handleSubmitOffer}
                disabled={!offerMessage.trim() || isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Offer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
