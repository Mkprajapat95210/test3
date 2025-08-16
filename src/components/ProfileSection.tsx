import ProfileContent from './ProfileContent';
import ProfileSidebar from './ProfileSidebar';
import ProfilePortfolioTab from './ProfilePortfolioTab';
import ProfileFollowersTab from './ProfileFollowersTab';
import ProfileFollowingTab from './ProfileFollowingTab';
import ProfileSettingsTab from './ProfileSettingsTab';
import ProfileHiddenItemTab from './ProfileHiddenItemTab';
import ProfileRefundedTab from './ProfileRefundedTab';
import ProfileEarningTab from './ProfileEarningTab';
import ProfileStatementTab from './ProfileStatementTab';
import ProfileReviewTab from './ProfileReviewTab';
import ProfileDownloadTab from './ProfileDownloadTab';

interface ProfileSectionProps {}

const ProfileSection: React.FC<ProfileSectionProps> = () => {
  return (
    <section className="profile pt-5 padding-b-120">
      <div className="container container-two">
        <div className="tab-content" id="pills-tabb">
          <div className="tab-pane fade show active" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabIndex={0}>
            <div className="profile-wrapper">
              <ProfileContent />
              <ProfileSidebar />
            </div>
          </div>

          <ProfilePortfolioTab />
          <ProfileFollowersTab />
          <ProfileFollowingTab />
          <ProfileSettingsTab />
          <ProfileHiddenItemTab />
          <ProfileRefundedTab />
          <ProfileEarningTab />
          <ProfileStatementTab />
          <ProfileReviewTab />
          <ProfileDownloadTab />
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
