import { Link } from 'react-router-dom';

interface NavMenuProps {
  isMobile?: boolean;
}

function NavMenu(props: NavMenuProps) {
  const menuClass = props.isMobile ? 'nav-menu flx-align nav-menu--mobile' : 'nav-menu flx-align';
  const submenuClass = 'nav-submenu';
  const submenuItemClass = 'nav-submenu__item';
  const submenuLinkClass = 'nav-submenu__link';

  return (
    <ul className={menuClass}>
      <li className="nav-menu__item has-submenu">
        <a href="javascript:void(0)" className="nav-menu__link">Home</a>
        <ul className={submenuClass}>
          <li className={submenuItemClass}>
            <Link to="/" className={submenuLinkClass}> Home One</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/index-two" className={submenuLinkClass}> Home Two</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/index-three" className={submenuLinkClass}> Home Three</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu">
        <a href="javascript:void(0)" className="nav-menu__link">Products</a>
        <ul className={submenuClass}>
          <li className={submenuItemClass}>
            <Link to="/all-product" className={submenuLinkClass}> All Products</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/product-details" className={submenuLinkClass}> Product Details</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu">
        <a href="javascript:void(0)" className="nav-menu__link">Pages</a>
        <ul className={submenuClass}>
          <li className={submenuItemClass}>
            <Link to="/profile" className={submenuLinkClass}> Profile</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/cart" className={submenuLinkClass}> Shopping Cart</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/cart-personal" className={submenuLinkClass}> Mailing Address</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/cart-payment" className={submenuLinkClass}> Payment Method</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/cart-thank-you" className={submenuLinkClass}> Preview Order</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/dashboard" className={submenuLinkClass}> Dashboard</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu">
        <a href="javascript:void(0)" className="nav-menu__link">Blog</a>
        <ul className={submenuClass}>
          <li className={submenuItemClass}>
            <Link to="/blog" className={submenuLinkClass}> Blog</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/blog-details" className={submenuLinkClass}> Blog Details</Link>
          </li>
          <li className={submenuItemClass}>
            <Link to="/blog-details-sidebar" className={submenuLinkClass}> Blog Details Sidebar</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item">
        <Link to="/contact" className="nav-menu__link">Contact</Link>
      </li>
    </ul>
  );
}
export default NavMenu;