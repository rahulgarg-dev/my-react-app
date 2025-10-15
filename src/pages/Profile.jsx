import React from "react";

const Profile = () => {
  return (
    <div className="phone-screen profile-page">
      <div className="profile-header">
        
        <div className="profile-pic">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
          />
          <span className="plus-icon">+</span>
        </div>
        <div className="profile-info">
          <h2>Marry Doe</h2>
          <p>marrydoe@gmail.com</p>
        </div>
      </div>
      <p className="profile-desc">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel
        ullamcorper arcu.
      </p>
    </div>
  );
};

export default Profile;