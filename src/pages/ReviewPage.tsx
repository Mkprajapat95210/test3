import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import ReviewSection from '../components/ReviewSection';
import DashboardFooter from '../components/DashboardFooter';

interface ReviewPageProps {}

const ReviewPage: React.FC<ReviewPageProps> = () => {
  return (
    <>
      {/*==================== Preloader Start ====================*/}
      <div className="loader-mask">
        <div className="loader">
          <div />
          <div />
        </div>
      </div>
      {/*==================== Preloader End ====================*/}

      {/*==================== Overlay Start ====================*/}
      <div className="overlay" />
      {/*==================== Overlay End ====================*/}

      {/*==================== Sidebar Overlay End ====================*/}
      <div className="side-overlay" />
      {/*==================== Sidebar Overlay End ====================*/}

      {/* ==================== Scroll to Top End Here ==================== */}
      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>
      {/* ==================== Scroll to Top End Here ==================== */}

      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <ReviewSection />
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default ReviewPage;
