import Header from '../components/layout/Header';
import MobileMenu from '../components/layout/MobileMenu';
import BreadcrumbTwo from '../components/sections/BreadcrumbTwo';
import ProductDetailsSection from '../components/sections/ProductDetailsSection';
import BrandSection from '../components/sections/BrandSection';
import Footer from '../components/layout/Footer';
import BottomFooter from '../components/layout/BottomFooter';

function ProductDetailsPage() {
  return (
    <>
      <MobileMenu />
      <Header />
      <BreadcrumbTwo />
      <ProductDetailsSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
}

export default ProductDetailsPage;
