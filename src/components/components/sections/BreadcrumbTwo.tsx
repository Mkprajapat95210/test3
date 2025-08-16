import { Link } from 'react-router-dom';
import ProductTabs from './ProductTabs';

interface BreadcrumbTwoProps {}

function BreadcrumbTwo(props: BreadcrumbTwoProps) {
  return (
    <section className="breadcrumb border-bottom p-0 d-block section-bg position-relative z-index-1">
      <div className="breadcrumb-two">
        <img src="/assets/images/gradients/breadcrumb-gradient-bg.png" alt="" className="bg--gradient" />
        <div className="container container-two">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="breadcrumb-two-content">
                <ul className="breadcrumb-list flx-align gap-2 mb-2">
                  <li className="breadcrumb-list__item font-14 text-body">
                    <Link to="/index-2" className="breadcrumb-list__link text-body hover-text-main">Home</Link>
                  </li>
                  <li className="breadcrumb-list__item font-14 text-body">
                    <span className="breadcrumb-list__icon font-10"><i className="fas fa-chevron-right"></i></span>
                  </li>
                  <li className="breadcrumb-list__item font-14 text-body">
                    <Link to="/all-product" className="breadcrumb-list__link text-body hover-text-main">Products</Link>
                  </li>
                  <li className="breadcrumb-list__item font-14 text-body">
                    <span className="breadcrumb-list__icon font-10"><i className="fas fa-chevron-right"></i></span>
                  </li>
                  <li className="breadcrumb-list__item font-14 text-body">
                    <span className="breadcrumb-list__text">SaaS</span>
                  </li>
                </ul>

                <h3 className="breadcrumb-two-content__title mb-3 text-capitalize">Quantum: SaaS Landing Page WordPress Theme</h3>

                <div className="breadcrumb-content flx-align gap-3">
                  <div className="breadcrumb-content__item text-heading fw-500 flx-align gap-2">
                    <span className="text">By <a href="#" className="link text-main fw-600">Oviousdev</a> </span>
                  </div>
                  <div className="breadcrumb-content__item text-heading fw-500 flx-align gap-2">
                    <span className="icon">
                      <img src="/assets/images/icons/cart-icon.svg" alt="" className="white-version" />
                      <img src="/assets/images/icons/cart-white.svg" alt="" className="dark-version w-20" />
                    </span>
                    <span className="text">158 sales</span>
                  </div>
                  <div className="breadcrumb-content__item text-heading fw-500 flx-align gap-2">
                    <span className="icon">
                      <img src="/assets/images/icons/check-icon.svg" alt="" className="white-version" />
                      <img src="/assets/images/icons/check-icon-white.svg" alt="" className="dark-version" />
                    </span>
                    <span className="text">Recently Updated</span>
                  </div>
                  <div className="breadcrumb-content__item text-heading fw-500 flx-align gap-2">
                    <span className="icon">
                      <img src="/assets/images/icons/check-icon.svg" alt="" className="white-version" />
                      <img src="/assets/images/icons/check-icon-white.svg" alt="" className="dark-version" />
                    </span>
                    <span className="text">Well Documented</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container container-two">
        <ProductTabs />
      </div>
    </section>
  );
}

export default BreadcrumbTwo;
