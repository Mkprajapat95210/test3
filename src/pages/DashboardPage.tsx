import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DashboardWidget from '../components/DashboardWidget';
import SalesHistoryCard from '../components/SalesHistoryCard';
import TopCountriesCard from '../components/TopCountriesCard';
import SalesTable from '../components/SalesTable';
import DashboardFooter from '../components/DashboardFooter';

interface DashboardPageProps {}

function DashboardPage(props: DashboardPageProps) {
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
              <div className="welcome-balance mt-2 mb-40 flx-between gap-2">
                <div className="welcome-balance__left">
                  <h4 className="welcome-balance__title mb-0">Welcome back! Michel</h4>
                </div>
                <div className="welcome-balance__right flx-align gap-2">
                  <span className="welcome-balance__text fw-500 text-heading">Available Balance:</span>
                  <h4 className="welcome-balance__balance mb-0">$580.00</h4>
                </div>
              </div>
              <div className="dashboard-body__item-wrapper">
                <div className="dashboard-body__item">
                  <div className="row gy-4">
                    <DashboardWidget
                      shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                      shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                      iconSrc="/assets/images/icons/dashboard-widget-icon1.svg"
                      number="2M+"
                      text="Total Products"
                      chartIconSrc="/assets/images/icons/chart-icon.svg"
                    />
                    <DashboardWidget
                      shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                      shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                      iconSrc="/assets/images/icons/dashboard-widget-icon2.svg"
                      number="$5289.00"
                      text="Total Earnings"
                      chartIconSrc="/assets/images/icons/chart-icon.svg"
                    />
                    <DashboardWidget
                      shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                      shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                      iconSrc="/assets/images/icons/dashboard-widget-icon3.svg"
                      number="5,2458"
                      text="Total Downloads"
                      chartIconSrc="/assets/images/icons/chart-icon.svg"
                    />
                    <DashboardWidget
                      shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                      shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                      iconSrc="/assets/images/icons/dashboard-widget-icon4.svg"
                      number="2,589"
                      text="Total Sales"
                      chartIconSrc="/assets/images/icons/chart-icon.svg"
                    />
                  </div>
                </div>
                <div className="dashboard-body__item">
                  <div className="row gy-4">
                    <SalesHistoryCard />
                    <TopCountriesCard />
                  </div>
                </div>
                <SalesTable />
              </div>
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
}

export default DashboardPage;
