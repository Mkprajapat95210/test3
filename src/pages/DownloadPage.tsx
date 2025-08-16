import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DownloadSection from '../components/DownloadSection';
import DashboardFooter from '../components/DashboardFooter';

interface DownloadPageProps {
}

function DownloadPage(props: DownloadPageProps) {
  return (
    <>
      {/* Preloader is omitted as per instructions (not a logical component) */}
      {/* Overlay is omitted as per instructions (not a logical component) */}
      {/* Sidebar Overlay is omitted as per instructions (not a logical component) */}
      {/* Scroll to Top is omitted as per instructions (not a logical component) */}

      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />

          <div className="dashboard-body">
            <DashboardNav />

            <div className="dashboard-body__content">
              <DownloadSection />
            </div>

            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
}

export default DownloadPage;