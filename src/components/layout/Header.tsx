import NavMenu from '../common/NavMenu';
import { Link } from 'react-router-dom';

interface HeaderProps {}

const Header: React.FC<HeaderProps> = () => {
  return (
    <header className="header">
      <div className="container container-full">
        <nav className="header-inner flx-between">
          <div className="logo">
            <Link to="/home-one" className="link white-version">
              <img src="/assets/images/logo/logo.png" alt="Logo" />
            </Link>
            <Link to="/home-one" className="link dark-version">
              <img src="/assets/images/logo/white-logo.png" alt="Logo" />
            </Link>
          </div>
          <div className="header-menu d-lg-block d-none">
            <NavMenu isMobile={false} />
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
            <div className="header-right__inner gap-3 flx-align d-lg-flex d-none">
              <Link to="/register" className="btn btn-main pill">
                <span className="icon-left icon">
                  <img src="/assets/images/icons/user.svg" alt="" />
                </span>Create Account
              </Link>
              <div className="language-select flx-align select-has-icon">
                <img src="/assets/images/icons/globe.svg" alt="" className="globe-icon white-version" />
                <img src="/assets/images/icons/globe-white.svg" alt="" className="globe-icon dark-version" />
                <select className="select py-0 ps-2 border-0 fw-500">
                  <option value="1">Eng</option>
                  <option value="2">Bn</option>
                  <option value="3">Eur</option>
                  <option value="4">Urd</option>
                </select>
              </div>
            </div>
            <button type="button" className="toggle-mobileMenu d-lg-none"> <i className="las la-bars"></i> </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;