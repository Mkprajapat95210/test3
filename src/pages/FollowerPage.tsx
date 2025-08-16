import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import FollowerContent from '../components/FollowerContent';
import DashboardFooter from '../components/DashboardFooter';

interface FollowerPageProps {}

function FollowerPage(props: FollowerPageProps) {
  return (
    <>
      <div className="loader-mask">
        <div className="loader">
          <div></div>
          <div></div>
        </div>
      </div>

      <div className="overlay"></div>

      <div className="side-overlay"></div>

      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>

      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />

          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <FollowerContent />
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
}

export default FollowerPage;
