import PersonalInfoForm from './PersonalInfoForm';
import PayoutsForm from './PayoutsForm';
import ChangePasswordForm from './ChangePasswordForm';

interface DashboardCardProps {}

function DashboardCard(props: DashboardCardProps) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card__header pb-0">
        <ul className="nav tab-bordered nav-pills" id="pills-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button className="nav-link font-18 font-heading active" id="pills-personalInfo-tab" data-bs-toggle="pill" data-bs-target="#pills-personalInfo" type="button" role="tab" aria-controls="pills-personalInfo" aria-selected="true">Personal Info</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className="nav-link font-18 font-heading" id="pills-payouts-tab" data-bs-toggle="pill" data-bs-target="#pills-payouts" type="button" role="tab" aria-controls="pills-payouts" aria-selected="false">Payouts</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className="nav-link font-18 font-heading" id="pills-changePassword-tab" data-bs-toggle="pill" data-bs-target="#pills-changePassword" type="button" role="tab" aria-controls="pills-changePassword" aria-selected="false">Change Password</button>
          </li>
        </ul>
      </div>

      <div className="profile-info-content">
        <div className="tab-content" id="pills-tabContent">
          <div className="tab-pane fade show active" id="pills-personalInfo" role="tabpanel" aria-labelledby="pills-personalInfo-tab" tabIndex={0}>
            <PersonalInfoForm />
          </div>
          <div className="tab-pane fade" id="pills-payouts" role="tabpanel" aria-labelledby="pills-payouts-tab" tabIndex={0}>
            <PayoutsForm />
          </div>
          <div className="tab-pane fade" id="pills-changePassword" role="tabpanel" aria-labelledby="pills-changePassword-tab" tabIndex={0}>
            <ChangePasswordForm />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;
