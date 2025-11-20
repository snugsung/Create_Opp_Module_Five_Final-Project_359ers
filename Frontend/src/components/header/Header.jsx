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
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" > 
      <a className="navbar-brand p-2" href="/">359 Sports</a>
      {DEPARTMENTS.map((department, key) => <div className="container-fluid" key={key}><NavLink to={`/departments/${department}`}>{department}</NavLink></div>)}
      {apiError && <span>Api Error</span>}
    </nav>
  );
};

export default Header;
