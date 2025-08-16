import { Link } from 'react-router-dom';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import SettingContent from '../components/SettingContent';
import DashboardFooter from '../components/DashboardFooter';

interface SettingPageProps {}

const SettingPage: React.FC<SettingPageProps> = () => {
  return (
    <>
      {/*==================== Preloader Start ====================*/}
      <div className="loader-mask">
        <div className="loader">
          <div></div>
          <div></div>
        </div>
      </div>
      {/*==================== Preloader End ====================*/}

      {/*==================== Overlay Start ====================*/}
      <div className="overlay"></div>
      {/*==================== Overlay End ====================*/}

      {/*==================== Sidebar Overlay End ====================*/}
      <div className="side-overlay"></div>
      {/*==================== Sidebar Overlay End ====================*/}

      {/* ==================== Scroll to Top End Here ==================== */}
      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>
      {/* ==================== Scroll to Top End Here ==================== */}

      <MobileMenu />

      {/* ================================== Dashboard Start =========================== */}
      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <div className="card common-card">
                <div className="card-body">
                  <SettingContent />
                </div>
              </div>
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
      {/* ================================== Dashboard End =========================== */}
    </>
  );
};

export default SettingPage;