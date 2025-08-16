import { Link } from 'react-router-dom';
import NavMenu from './NavMenu';
import HeaderRightInner from './HeaderRightInner';

interface HeaderProps {}

export default function Header(props: HeaderProps) {
  return (
    <header className="header">
      <div className="container container-full">
        <nav className="header-inner flx-between">
          <div className="logo">
            <Link to="/" className="link white-version">
              <img src="/assets/images/logo/logo.png" alt="Logo" />
            </Link>
            <Link to="/" className="link dark-version">
              <img src="/assets/images/logo/white-logo.png" alt="Logo" />
            </Link>
          </div>
          <div className="header-menu d-lg-block d-none">
            <NavMenu />
          </div>
          <div className="header-right flx-align">
            <Link to="/cart" className="header-right__button cart-btn position-relative">
              <img src="/assets/images/icons/cart.svg" alt="" className="white-version" />
              <img src="/assets/images/icons/cart-white.svg" alt="" className="dark-version" />
              <span className="qty-badge font-12">0</span>
            </Link>
            <div className="theme-switch-wrapper position-relative">
              <label className="theme-switch" htmlFor="checkbox">
                <input type="checkbox" className="d-none" id="checkbox" />
                <span className="slider text-black header-right__button white-version">
                  <img src="/assets/images/icons/sun.svg" alt="" />
                </span>
                <span className="slider text-black header-right__button dark-version">
                  <img src="/assets/images/icons/moon.svg" alt="" />
                </span>
              </label>
            </div>
            <HeaderRightInner />
            <button type="button" className="toggle-mobileMenu d-lg-none"> <i className="las la-bars"></i> </button>
          </div>
        </nav>
      </div>
    </header>
  );
}