import React, { useState, useEffect } from 'react';
import '../styles/ProfileStyles.css';

export default function Profile() {
  // Load from localStorage or use defaults
  const [profileInfo, setProfileInfo] = useState(() => {
    const saved = localStorage.getItem('profileInfo');
    return saved ? JSON.parse(saved) : {
      name: '',
      email: '',
      phone: '',
      location: '',
      bio: ''
    };
  });

  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem('skills');
    return saved ? JSON.parse(saved) : [
      'JavaScript',
      'React',
      'Node.js',
      'Python',
      'TypeScript',
      'Git',
      'REST APIs',
      'Database Design',
      'Agile/Scrum',
      'Problem Solving'
    ];
  });

  const [assets, setAssets] = useState(() => {
    const saved = localStorage.getItem('assets');
    return saved ? JSON.parse(saved) : [
      'GitHub Portfolio',
      'AWS Certification',
      'Personal Projects',
      'Tech Blog'
    ];
  });

  const [showSkillModal, setShowSkillModal] = useState(false);
  const [showAssetModal, setShowAssetModal] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [assetInput, setAssetInput] = useState('');

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('profileInfo', JSON.stringify(profileInfo));
  }, [profileInfo]);

  useEffect(() => {
    localStorage.setItem('skills', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem('assets', JSON.stringify(assets));
  }, [assets]);

  const handleProfileChange = (field, value) => {
    setProfileInfo({ ...profileInfo, [field]: value });
  };

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
      setShowSkillModal(false);
    }
  };

  const handleAddAsset = () => {
    if (assetInput.trim()) {
      setAssets([...assets, assetInput.trim()]);
      setAssetInput('');
      setShowAssetModal(false);
    }
  };

  return (
    <div className="profile-container">
      <h1 className="page-title">Profile</h1>
      
      {/* Profile Information Section */}
      <div className="profile-section">
        <div className="section-header">
          <h2 className="section-title">Profile Information</h2>
        </div>
        <div className="profile-form">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={profileInfo.name}
              onChange={(e) => handleProfileChange('name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={profileInfo.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              className="form-input"
              placeholder="Enter your phone number"
              value={profileInfo.phone}
              onChange={(e) => handleProfileChange('phone', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your location"
              value={profileInfo.location}
              onChange={(e) => handleProfileChange('location', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea
              className="form-textarea"
              placeholder="Tell us about yourself"
              value={profileInfo.bio}
              onChange={(e) => handleProfileChange('bio', e.target.value)}
              rows="4"
            />
          </div>
        </div>
      </div>
      
      {/* Skills Section */}
      <div className="profile-section">
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
          <button 
            className="add-button"
            onClick={() => setShowSkillModal(true)}
          >
            Add Skill +
          </button>
        </div>
        <div className="items-list">
          {skills.length === 0 ? (
            <p className="empty-message">No skills added yet</p>
          ) : (
            skills.map((skill, index) => (
              <div key={index} className="list-item">{skill}</div>
            ))
          )}
        </div>
      </div>

      {/* Assets Section */}
      <div className="profile-section">
        <div className="section-header">
          <h2 className="section-title">Assets</h2>
          <button 
            className="add-button"
            onClick={() => setShowAssetModal(true)}
          >
            Add Assets +
          </button>
        </div>
        <div className="items-list">
          {assets.length === 0 ? (
            <p className="empty-message">No assets added yet</p>
          ) : (
            assets.map((asset, index) => (
              <div key={index} className="list-item">{asset}</div>
            ))
          )}
        </div>
      </div>

      {/* Skill Modal */}
      {showSkillModal && (
        <div className="modal-overlay" onClick={() => setShowSkillModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Add New Skill</h3>
            <input
              type="text"
              className="modal-input"
              placeholder="Enter skill name"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
            />
            <div className="modal-buttons">
              <button className="modal-button cancel" onClick={() => setShowSkillModal(false)}>
                Cancel
              </button>
              <button className="modal-button add" onClick={handleAddSkill}>
                Add Skill
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Asset Modal */}
      {showAssetModal && (
        <div className="modal-overlay" onClick={() => setShowAssetModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Add New Asset</h3>
            <input
              type="text"
              className="modal-input"
              placeholder="Enter asset name"
              value={assetInput}
              onChange={(e) => setAssetInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddAsset()}
            />
            <div className="modal-buttons">
              <button className="modal-button cancel" onClick={() => setShowAssetModal(false)}>
                Cancel
              </button>
              <button className="modal-button add" onClick={handleAddAsset}>
                Add Asset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
