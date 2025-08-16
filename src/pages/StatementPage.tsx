import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import StatementSection from '../components/StatementSection';
import DashboardFooter from '../components/DashboardFooter';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';

interface StatementPageProps {
}

function StatementPage(props: StatementPageProps) {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <StatementSection />
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
}

export default StatementPage;