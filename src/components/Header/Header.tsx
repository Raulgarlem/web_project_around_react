// Header.tsx

import type { JSX } from 'react/jsx-runtime';
import logo from '/images/logo.svg'; 
//import './Header.css';

function Header(): JSX.Element {
  return (
    <div className='header page__section'>
          <img
            src={logo}
            alt='Around the U.S logo'
            className='logo header__logo'
          />
    </div>
  );
}

export default Header;