import { Link } from 'react-router-dom';
import LanguageSelect from './LanguageSelect';

interface HeaderAuthControlsProps {}

function HeaderAuthControls(props: HeaderAuthControlsProps) {
  return (
    <div className="header-right__inner gap-3 flx-align d-lg-flex d-none">
      <Link to="/register" className="btn btn-main pill">
        <span className="icon-left icon">
          <img src="/assets/images/icons/user.svg" alt="" />
        </span>Create Account
      </Link>
      <LanguageSelect />
    </div>
  );
}

export default HeaderAuthControls;
