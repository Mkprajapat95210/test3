import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import BannerThree from '../components/BannerThree';
import BrandThree from '../components/BrandThree';
import AboutThree from '../components/AboutThree';
import ServiceThree from '../components/ServiceThree';
import FeaturedProduct from '../components/FeaturedProduct';
import ChooseUs from '../components/ChooseUs';
import WorkingProcess from '../components/WorkingProcess';
import LatestProject from '../components/LatestProject';
import Team from '../components/Team';
import Payment from '../components/Payment';
import TestimonialThree from '../components/TestimonialThree';
import PricingPlanThree from '../components/PricingPlanThree';
import Blog from '../components/Blog';
import NewsletterThree from '../components/NewsletterThree';
import FooterThree from '../components/FooterThree';
import BottomFooter from '../components/BottomFooter';

interface IndexThreePageProps {}

function IndexThreePage(props: IndexThreePageProps) {
  return (
    <main className="main-wrapper index-three-wrapper position-relative z-index-1">
      <img src="/assets/images/shapes/border-box.png" alt="" className="border-box" />

      <Header />

      <MobileMenu />

      <BannerThree />

      <BrandThree />

      <AboutThree />

      <ServiceThree />

      <FeaturedProduct />

      <ChooseUs />

      <WorkingProcess />

      <LatestProject />

      <Team />

      <Payment />

      <TestimonialThree />

      <PricingPlanThree />

      <Blog />

      <NewsletterThree />

      <FooterThree />

      <BottomFooter />
    </main>
  );
}

export default IndexThreePage;
