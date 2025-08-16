import { Link } from 'react-router-dom';

interface CommonCardProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const CommonCard: React.FC<CommonCardProps> = ({ id, title, children }) => (
  <div className="card common-card border border-gray-five overflow-hidden mb-24" id={id}>
    <div className="card-header">
      <h6 className="title">{title}</h6>
    </div>
    <div className="card-body">{children}</div>
  </div>
);

interface ProfileSettingsTabProps {}

const ProfileSettingsTab: React.FC<ProfileSettingsTabProps> = () => {
  return (
    <div className="tab-pane fade" id="pills-Settingss" role="tabpanel" aria-labelledby="pills-Settingss-tab" tabIndex={0}>
      <div className="row gy-4">
        <div className="col-lg-4 pe-xl-5">
          <div className="setting-sidebar">
            <h6 className="setting-sidebar__title">Your Details</h6>
            <ul className="setting-sidebar-list">
              <li className="setting-sidebar-list__item">
                <a href="#personalInfo" className="setting-sidebar-list__link active">
                  Personal Information
                </a>
              </li>
              <li className="setting-sidebar-list__item">
                <a href="#profile" className="setting-sidebar-list__link">
                  Profile
                </a>
              </li>
              <li className="setting-sidebar-list__item">
                <a href="#paymentSystem" className="setting-sidebar-list__link">
                  Setup Payment System
                </a>
              </li>
              <li className="setting-sidebar-list__item">
                <a href="#emailSetting" className="setting-sidebar-list__link">
                  Email Setting
                </a>
              </li>
              <li className="setting-sidebar-list__item">
                <a href="#socialNetwork" className="setting-sidebar-list__link">
                  Social Networks
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="setting-content" data-bs-spy="scroll" data-bs-target="#sidebar-scroll-spy">
            <CommonCard id="personalInfo" title="Personal Information">
              <div className="row gy-3">
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="fName" className="form-label">First Name</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="fName" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="lName" className="form-label">Last Name</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="lName" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="country" className="form-label">Country</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="country" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="address" className="form-label">Address</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="address" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="city" className="form-label">City</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="city" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="zipCode" className="form-label">Zip Code</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="zipCode" />
                </div>
              </div>
            </CommonCard>

            <CommonCard id="profile" title="Personal Information">
              <div className="row gy-3">
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="fileUpload" className="form-label">Upload a New Avatar</label>
                  <input type="file" className="common-input common-input--md border--color-dark bg--white" id="fileUpload" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="fileUploadTwo" className="form-label">Upload a New Avatar</label>
                  <input type="file" className="common-input common-input--md border--color-dark bg--white" id="fileUploadTwo" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="ProfileHeading" className="form-label">Profile Heading</label>
                  <input type="text" className="common-input common-input--md border--color-dark bg--white" id="ProfileHeading" />
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label className="form-label">Show Country on Your</label>
                  <div className="flx-align gap-3 mt-2">
                    <div className="common-check common-radio mb-0">
                      <input className="form-check-input" type="radio" name="showCountry" id="yes" />
                      <label className="form-check-label ps-2" htmlFor="yes">Yes</label>
                    </div>
                    <div className="common-check common-radio mb-0">
                      <input className="form-check-input" type="radio" name="showCountry" id="no" />
                      <label className="form-check-label ps-2" htmlFor="no">No</label>
                    </div>
                  </div>
                </div>
                <div className="col-sm-12">
                  <label htmlFor="aboutProfile" className="form-label">Write Something About Your Profile</label>
                  <textarea className="common-input common-input--md border--color-dark bg--white" id="aboutProfile"></textarea>
                </div>
              </div>
            </CommonCard>

            <CommonCard id="paymentSystem" title="Payment Method">
              <div className="payment-method mb-0">
                <div className="payment-method__wrapper arrow-sm">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((num) => (
                    <div key={num} className="payment-method__item">
                      <input className="form-check-input" type="radio" name="payment" id={`payment${num}`} hidden defaultChecked={num === 2} />
                      <label className="form-check-label" htmlFor={`payment${num}`}>
                        <img src={`/assets/images/thumbs/payment-method${num}.png`} alt="" />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </CommonCard>

            <CommonCard id="emailSetting" title="Email Settings">
              <div className="row gy-3">
                <div className="col-sm-6 col-xs-6">
                  <div className="common-check">
                    <input className="form-check-input" type="checkbox" id="ratingReminder" />
                    <label className="form-check-label" htmlFor="ratingReminder"> Rating reminder send an email for client rating </label>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <div className="common-check">
                    <input className="form-check-input" type="checkbox" id="reviewNotification" />
                    <label className="form-check-label" htmlFor="reviewNotification"> Item review notification</label>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <div className="common-check">
                    <input className="form-check-input" type="checkbox" id="updateNotification" />
                    <label className="form-check-label" htmlFor="updateNotification"> Item update notification</label>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <div className="common-check">
                    <input className="form-check-input" type="checkbox" id="dailyNootification" />
                    <label className="form-check-label" htmlFor="dailyNootification"> Daily update notification</label>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <div className="common-check">
                    <input className="form-check-input" type="checkbox" id="itemNotification" />
                    <label className="form-check-label" htmlFor="itemNotification"> Item Notification</label>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <div className="common-check">
                    <input className="form-check-input" type="checkbox" id="commentNotification" />
                    <label className="form-check-label" htmlFor="commentNotification"> Item comment notification</label>
                  </div>
                </div>
              </div>
            </CommonCard>

            <CommonCard id="socialNetwork" title="Social Network Settings">
              <div className="row gy-3">
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="facebookUrl" className="form-label">Facebook Profile Url</label>
                  <div className="position-relative">
                    <input type="url" className="common-input common-input--md common-input--withLeftIcon" id="facebookUrl" placeholder="Facebook Profile Url" />
                    <span className="input-icon input-icon--left text-main">
                      <i className="fab fa-facebook-f"></i>
                    </span>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="linkedinUrl" className="form-label">Linkedin Profile Url</label>
                  <div className="position-relative">
                    <input type="url" className="common-input common-input--md common-input--withLeftIcon" id="linkedinUrl" placeholder="Linkedin Profile Url" />
                    <span className="input-icon input-icon--left text-main">
                      <i className="fab fa-linkedin-in"></i>
                    </span>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="behanceUrl" className="form-label">Behance Profile Url</label>
                  <div className="position-relative">
                    <input type="url" className="common-input common-input--md common-input--withLeftIcon" id="behanceUrl" placeholder="Behance Profile Url" />
                    <span className="input-icon input-icon--left text-main">
                      <i className="fab fa-behance"></i>
                    </span>
                  </div>
                </div>
                <div className="col-sm-6 col-xs-6">
                  <label htmlFor="dribbleUrl" className="form-label">Dribble Profile Url</label>
                  <div className="position-relative">
                    <input type="url" className="common-input common-input--md common-input--withLeftIcon" id="dribbleUrl" placeholder="Dribble Profile Url" />
                    <span className="input-icon input-icon--left text-main">
                      <i className="fab fa-dribbble"></i>
                    </span>
                  </div>
                </div>
              </div>
            </CommonCard>
            <button type="button" className="btn w-100 btn-main btn-md">Save Information</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettingsTab;
