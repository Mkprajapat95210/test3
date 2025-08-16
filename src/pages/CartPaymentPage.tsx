import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BreadcrumbFour from '../components/BreadcrumbFour';
import CartPayment from '../components/CartPayment';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';

interface CartPaymentPageProps {}

export default function CartPaymentPage(props: CartPaymentPageProps) {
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
      <Header />
      <BreadcrumbFour />
      <CartPayment />
      <BrandSection />
      <Footer />
    </>
  );
}