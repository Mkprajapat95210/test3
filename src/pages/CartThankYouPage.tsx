import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import CartThankYouSection from '../components/CartThankYouSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

interface CartThankYouPageProps {}

function CartThankYouPage(props: CartThankYouPageProps) {
  return (
    <>
      <MobileMenu />
      <Header />
      <CartThankYouSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
}

export default CartThankYouPage;
