import { Link } from 'react-router-dom';
import LanguageSelect from './LanguageSelect';

interface MobileHeaderRightProps {
}

function MobileHeaderRight(props: MobileHeaderRightProps) {
  return (
    <div className="header-right__inner d-lg-none my-3 gap-1 d-flex flx-align">
      <Link to="/register" className="btn btn-main pill">
        <span className="icon-left icon">
          <img src="/assets/images/icons/user.svg" alt="" />
        </span>Create Account
      </Link>
      <LanguageSelect />
    </div>
  );
}

export default MobileHeaderRight;