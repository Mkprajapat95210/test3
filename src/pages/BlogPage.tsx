import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import Breadcrumb from '../components/Breadcrumb';
import BlogSection from '../components/BlogSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';

interface BlogPageProps {}

function BlogPage(props: BlogPageProps) {
  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Blog' }
  ];

  const blogPosts = [
    {
      image: '/assets/images/thumbs/blog1.png',
      tag: 'Hiring',
      date: 'Jan 17, 2024',
      title: 'How to hire a right business executive for your company',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog2.png',
      tag: 'Workshop',
      date: 'Jan 17, 2024',
      title: 'The Gig Economy: Adapting to a Flexible Workforce',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog3.png',
      tag: 'Project Management',
      date: 'Jan 17, 2024',
      title: 'The Future of Remote Work: Strategies for Success',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog3.png',
      tag: 'Project Management',
      date: 'Jan 17, 2024',
      title: 'The Future of Remote Work: Strategies for Success',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog1.png',
      tag: 'Hiring',
      date: 'Jan 17, 2024',
      title: 'How to hire a right business executive for your company',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog2.png',
      tag: 'Workshop',
      date: 'Jan 17, 2024',
      title: 'The Gig Economy: Adapting to a Flexible Workforce',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog1.png',
      tag: 'Hiring',
      date: 'Jan 17, 2024',
      title: 'How to hire a right business executive for your company',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog2.png',
      tag: 'Workshop',
      date: 'Jan 17, 2024',
      title: 'The Gig Economy: Adapting to a Flexible Workforce',
      link: '/blog/details',
    },
    {
      image: '/assets/images/thumbs/blog3.png',
      tag: 'Project Management',
      date: 'Jan 17, 2024',
      title: 'The Future of Remote Work: Strategies for Success',
      link: '/blog/details',
    },
  ];

  const brands = [
    { src: '/assets/images/thumbs/brand-img1.png', alt: 'Brand Image 1', darkSrc: '/assets/images/thumbs/brand-white-img1.png' },
    { src: '/assets/images/thumbs/brand-img2.png', alt: 'Brand Image 2', darkSrc: '/assets/images/thumbs/brand-white-img2.png' },
    { src: '/assets/images/thumbs/brand-img3.png', alt: 'Brand Image 3', darkSrc: '/assets/images/thumbs/brand-white-img3.png' },
    { src: '/assets/images/thumbs/brand-img4.png', alt: 'Brand Image 4', darkSrc: '/assets/images/thumbs/brand-white-img4.png' },
    { src: '/assets/images/thumbs/brand-img5.png', alt: 'Brand Image 5', darkSrc: '/assets/images/thumbs/brand-white-img5.png' },
    { src: '/assets/images/thumbs/brand-img3.png', alt: 'Brand Image 3', darkSrc: '/assets/images/thumbs/brand-white-img3.png' },
  ];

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
      <Breadcrumb items={breadcrumbItems} title="Latest Blogs And Articles" />
      <BlogSection posts={blogPosts} currentPage={1} totalPages={5} />
      <BrandSection brands={brands} />
      <Footer />
    </>
  );
}

export default BlogPage;
