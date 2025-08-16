import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import CoverPhoto from '../components/CoverPhoto';
import ProfileInfo from '../components/ProfileInfo';
import DashboardCard from '../components/DashboardCard';
import DashboardFooter from '../components/DashboardFooter';

interface DashboardProfilePageProps {}

function DashboardProfilePage(props: DashboardProfilePageProps) {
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

            <CoverPhoto />

            <div className="dashboard-body__content profile-content-wrapper z-index-1 position-relative mt--100">
              <div className="profile">
                <div className="row gy-4">
                  <div className="col-xxl-3 col-xl-4">
                    <ProfileInfo />
                  </div>
                  <div className="col-xxl-9 col-xl-8">
                    <DashboardCard />
                  </div>
                </div>
              </div>
            </div>

            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
}

export default DashboardProfilePage;
