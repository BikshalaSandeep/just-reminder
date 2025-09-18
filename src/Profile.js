import React from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  return (
    <div>
      <p>This is a profile component</p>
      <Link to="/technical">Technical Page</Link>
    </div>
  );
};

export default Profile;
