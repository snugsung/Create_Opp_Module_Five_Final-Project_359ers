import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { DEPARTMENTS } from '../../utils/constants';

/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const [apiError] = useState(false);



  // return (
  //   <div>
  //     <NavLink to="/home">Home</NavLink>
  //     <NavLink to="/checkout">Cart</NavLink>
  //     {apiError && <span>Api Error</span>}
  //   </div>
  // );
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" > 
      <a className="navbar-brand" href="/">359 Sports</a>
      {DEPARTMENTS.map((department, key) => <div className="container-fluid" key={key}>{department}</div>)}
    </nav>
  );
};

export default Header;
