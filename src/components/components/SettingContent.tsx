import PersonalInformationForm from './settings/PersonalInformationForm';
import ProfileSettingsForm from './settings/ProfileSettingsForm';
import PaymentSystemSettings from './settings/PaymentSystemSettings';
import EmailSettings from './settings/EmailSettings';
import SocialNetworkSettings from './settings/SocialNetworkSettings';

interface SettingContentProps {}

const SettingContent: React.FC<SettingContentProps> = () => {
  return (
    <div className="row gy-4">
      <div className="col-lg-4 pe-xl-5">
        <div className="setting-sidebar top-24">
          <h6 className="setting-sidebar__title">Your Details</h6>
          <ul className="setting-sidebar-list">
            <li className="setting-sidebar-list__item"><a href="#personalInfo" className="setting-sidebar-list__link active">Personal Information</a></li>
            <li className="setting-sidebar-list__item"><a href="#profile" className="setting-sidebar-list__link">Profile</a></li>
            <li className="setting-sidebar-list__item"><a href="#paymentSystem" className="setting-sidebar-list__link">Setup Payment System</a></li>
            <li className="setting-sidebar-list__item"><a href="#emailSetting" className="setting-sidebar-list__link">Email Setting</a></li>
            <li className="setting-sidebar-list__item"><a href="#socialNetwork" className="setting-sidebar-list__link">Social Networks</a></li>
          </ul>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="setting-content" data-bs-spy="scroll" data-bs-target="#sidebar-scroll-spy">
          <PersonalInformationForm />
          <ProfileSettingsForm />
          <PaymentSystemSettings />
          <EmailSettings />
          <SocialNetworkSettings />
          <button type="button" className="btn w-100 btn-main btn-md">Save Information</button>
        </div>
      </div>
    </div>
  );
};

export default SettingContent;