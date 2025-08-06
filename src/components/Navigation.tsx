import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-200 p-4">
      <ul className="flex space-x-4">
        <li><NavLink to="/" activeClassName="font-bold">Home</NavLink></li>
        <li><NavLink to="/profile" activeClassName="font-bold">Profile</NavLink></li>
        <li><NavLink to="/questions" activeClassName="font-bold">Questions</NavLink></li>
        <li><NavLink to="/recommendations" activeClassName="font-bold">Recommendations</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;