import { Link } from 'react-router-dom';

interface BannerThreeProps {}

function BannerThree(props: BannerThreeProps) {
  return (
    <section className="banner-three">
      <div className="container container-full">
        <div className="banner-three__wrapper section-bg position-relative z-index-1">
          <img src="/assets/images/gradients/banner-gradient-two.png" alt="" className="bg--gradient" />
          <img src="/assets/images/shapes/line-curve1.png" alt="" className="line-curve one" />
          <img src="/assets/images/shapes/line-curve2.png" alt="" className="line-curve two" />
          <img src="/assets/images/shapes/element2.png" alt="" className="element two" />
          <div className="banner-three__inner">
            <div className="banner-three-content">
              <span className="banner-three-content__subtitle text-main fw-700 font-heading font-20">Welcome to Our Agency</span>
              <h1 className="banner-three-content__title my-3 text-capitalize">Full range of Digital Agency services</h1>
              <p className="banner-three-content__desc font-18">Lorem ipsum dolor sit amet consectetur. Arcu vestibulum dictumst fermentum rhoncus. Velit dual in sagittis.</p>
              <div className="buttons flx-align gap-sm-3 gap-2 mt-40">
                <Link to="/all-product" className="btn btn-black btn-lg-icon">
                  <span className="d-sm-flex d-none me-1">Our best </span> Services
                  <span className="icon-right icon">
                    <img src="/assets/images/icons/arrow-right-white.svg" alt="" />
                  </span>
                </Link>
                <Link to="/all-product" className="btn btn-outline-black btn-lg fw-500">
                  About Us
                </Link>
              </div>
              <div className="statistics-three-wrapper flx-align mt-64 position-relative d-inline-flex">
                <div className="statistics-three">
                  <h4 className="statistics-three__amount text-heading mb-0">2900+</h4>
                  <span className="statistics-three__text font-18 text-heading fw-500">Project Completed</span>
                </div>
                <div className="statistics-three">
                  <h4 className="statistics-three__amount text-heading mb-0">1680+</h4>
                  <span className="statistics-three__text font-18 text-heading fw-500">Customer Reviewed</span>
                </div>
                <img src="/assets/images/icons/curve-arrow.png" alt="" className="curve-arrow" />
              </div>
            </div>
            <div className="banner-three__right">
              <div className="banner-three-thumb position-relative">
                <img src="/assets/images/thumbs/banner-thumb.png" alt="" />
                <div className="statistics-three-box bg-white text-center">
                  <h5 className="statistics-three-box__amount text-heading">19k</h5>
                  <span className="statistics-three-box__text text-heading font-14">Themes &amp; Plugins</span>
                </div>
                <div className="happy-client-three flx-align">
                  <div className="happy-client-three__thumbs">
                    <img src="/assets/images/thumbs/happy-client1.png" alt="Client" className="happy-client-three__img" />
                    <img src="/assets/images/thumbs/happy-client2.png" alt="Client" className="happy-client-three__img" />
                    <img src="/assets/images/thumbs/happy-client3.png" alt="Client" className="happy-client-three__img" />
                    <img src="/assets/images/thumbs/happy-client4.png" alt="Client" className="happy-client-three__img" />
                  </div>
                  <span className="happy-client-three__text text-heading fw-500 text-center">2k Happy Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BannerThree;
