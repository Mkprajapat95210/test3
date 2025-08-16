import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import BreadcrumbTwo from './components/BreadcrumbTwo';
import ContactSection from './components/ContactSection';
import NewsletterTwo from './components/NewsletterTwo';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

interface ContactPageProps {}

const ContactPage = ({}: ContactPageProps) => {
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
      <main className="main-content">
        <BreadcrumbTwo />
        <ContactSection />
        <NewsletterTwo />
        <BrandSection />
      </main>
      <Footer />
      <BottomFooter />
    </>
  );
};

export default ContactPage;