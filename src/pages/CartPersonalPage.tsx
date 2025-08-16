import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BreadcrumbFour from '../components/BreadcrumbFour';
import CartPersonalInfoSection from '../components/CartPersonalInfoSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

interface CartPersonalPageProps {}

function CartPersonalPage(props: CartPersonalPageProps) {
  return (
    <>
      <Preloader />
      <div className="overlay" />
      <div className="side-overlay" />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbFour />
      <CartPersonalInfoSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
}

export default CartPersonalPage;