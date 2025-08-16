import { Link } from 'react-router-dom';

interface NavMenuProps {
  isMobile: boolean;
}

const NavMenu: React.FC<NavMenuProps> = ({ isMobile }) => {
  const menuClassName = isMobile ? 'nav-menu flx-align nav-menu--mobile' : 'nav-menu flx-align ';
  const submenuLinkClassName = 'nav-submenu__link';
  const navMenuLinkClassName = 'nav-menu__link';

  return (
    <ul className={menuClassName}>
      <li className="nav-menu__item has-submenu">
        <Link to="#" className={navMenuLinkClassName}>Home</Link>
        <ul className="nav-submenu">
          <li className="nav-submenu__item">
            <Link to="/home-one" className={submenuLinkClassName}> Home One</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/home-two" className={submenuLinkClassName}> Home Two</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/home-three" className={submenuLinkClassName}> Home Three</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu">
        <Link to="#" className={navMenuLinkClassName}>Products</Link>
         <ul className="nav-submenu">
            <li className="nav-submenu__item">
                <Link to="/all-product" className={submenuLinkClassName}> All Products</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/product-details" className={submenuLinkClassName}> Product Details</Link>
            </li>
        </ul>
    </li>
    <li className="nav-menu__item has-submenu">
        <Link to="#" className={navMenuLinkClassName}>Pages</Link>
         <ul className="nav-submenu">
            <li className="nav-submenu__item">
                <Link to="/profile" className={submenuLinkClassName}> Profile</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/cart" className={submenuLinkClassName}> Shopping Cart</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/cart-personal" className={submenuLinkClassName}> Mailing Address</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/cart-payment" className={submenuLinkClassName}> Payment Method</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/cart-thank-you" className={submenuLinkClassName}> Preview Order</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/dashboard" className={submenuLinkClassName}> Dashboard</Link>
            </li>
        </ul>
    </li>
    <li className="nav-menu__item has-submenu">
        <Link to="#" className={navMenuLinkClassName}>Blog</Link>
         <ul className="nav-submenu">
            <li className="nav-submenu__item">
                <Link to="/blog" className={submenuLinkClassName}> Blog</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/blog-details" className={submenuLinkClassName}> Blog Details</Link>
            </li>
            <li className="nav-submenu__item">
                <Link to="/blog-details-sidebar" className={submenuLinkClassName}> Blog Details Sidebar</Link>
            </li>
        </ul>
    </li>
    <li className="nav-menu__item">
        <Link to="/contact" className={navMenuLinkClassName}>Contact</Link>
    </li>
</ul>
  );
};

export default NavMenu;