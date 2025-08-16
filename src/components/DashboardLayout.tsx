import DashboardSidebar from './DashboardSidebar';
import DashboardNav from './DashboardNav';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function DashboardLayout(props: DashboardLayoutProps) {
  return (
    <section className="dashboard">
      <div className="dashboard__inner d-flex">
        <DashboardSidebar />
        <div className="dashboard-body">
          <DashboardNav />
          <div className="dashboard-body__content">
            {props.children}
          </div>
          <div className="dashboard-footer bottom-footer-two mt-32 border-0 bg-white">
            <div className="bottom-footer__inner flx-between gap-3">
              <p className="bottom-footer__text font-14"> Copyright © 2024 DPmarket, All rights reserved.</p>
              <div className="footer-links gap-4">
                <a href="#" className="footer-link hover-text-heading font-14">Terms of service</a>
                <a href="#" className="footer-link hover-text-heading font-14">Privacy Policy</a>
                <a href="#" className="footer-link hover-text-heading font-14">cookies</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardLayout;