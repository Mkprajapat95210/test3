import { Link } from 'react-router-dom';
import NavMenu from '../common/NavMenu';
import HeaderRight from './HeaderRight';

interface HeaderProps {}

function Header(props: HeaderProps) {
  return (
    <header className="header">
      <div className="container container-full">
        <nav className="header-inner flx-between">
          <div className="logo">
            <Link to="/index-2" className="link white-version">
              <img src="/assets/images/logo/logo.png" alt="Logo" />
            </Link>
            <Link to="/index-2" className="link dark-version">
              <img src="/assets/images/logo/white-logo.png" alt="Logo" />
            </Link>
          </div>
          <div className="header-menu d-lg-block d-none">
            <NavMenu />
          </div>
          <HeaderRight />
        </nav>
      </div>
    </header>
  );
}

export default Header;
