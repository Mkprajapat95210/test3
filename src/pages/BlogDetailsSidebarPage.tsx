import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import BlogDetailsTop from '../components/BlogDetailsTop';
import BlogDetailsContent from '../components/BlogDetailsContent';
import BlogSidebar from '../components/BlogSidebar';
import ArticleSection from '../components/ArticleSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

interface BlogDetailsSidebarPageProps {}

function BlogDetailsSidebarPage(props: BlogDetailsSidebarPageProps) {
  return (
    <>
      <MobileMenu />
      <Header />

      <section className="blog-details padding-y-120 position-relative overflow-hidden">
        <div className="container container-two">
          <BlogDetailsTop />
          <div className="row gy-4">
            <div className="col-lg-8 pe-lg-5">
              <BlogDetailsContent />
            </div>
            <div className="col-lg-4">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>

      <ArticleSection />

      <BrandSection />

      <Footer />

      <BottomFooter />
    </>
  );
}

export default BlogDetailsSidebarPage;
