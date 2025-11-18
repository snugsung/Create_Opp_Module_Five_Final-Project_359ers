import { useState } from 'react';
import { NavLink } from 'react-router-dom';

/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const [apiError] = useState(false);



  return (
    <div>
      <NavLink to="/home">Home</NavLink>
      <NavLink to="/checkout">Cart</NavLink>
      {apiError && <span>Api Error</span>}
    </div>
  );
};

export default Header;
