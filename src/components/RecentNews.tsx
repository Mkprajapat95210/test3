import { Link } from 'react-router-dom';

interface RecentNewsProps {}

function RecentNews(props: RecentNewsProps) {
  return (
    <div className="common-sidebar">
      <h6 className="common-sidebar__title">Recent News</h6>
      <div className="latest-blog">
        <div className="latest-blog__thumb">
          <Link to="/blog-details"> <img src="/assets/images/thumbs/latest-blog1.png" className="cover-img" alt="" /></Link>
        </div>
        <div className="latest-blog__content">
          <span className="latest-blog__date font-14 mb-2">January 15, 2024</span>
          <h6 className="latest-blog__title fw-500 font-body font-16">
            <Link to="/blog-details">There are many variations of business consulting.</Link>
          </h6>
        </div>
      </div>
      <div className="latest-blog">
        <div className="latest-blog__thumb">
          <Link to="/blog-details"> <img src="/assets/images/thumbs/latest-blog2.png" className="cover-img" alt="" /></Link>
        </div>
        <div className="latest-blog__content">
          <span className="latest-blog__date font-14 mb-2">January 15, 2024</span>
          <h6 className="latest-blog__title fw-500 font-body font-16">
            <Link to="/blog-details">Maecenas malesuada mauris libero, ultricies vehicula.</Link>
          </h6>
        </div>
      </div>
      <div className="latest-blog">
        <div className="latest-blog__thumb">
          <Link to="/blog-details"> <img src="/assets/images/thumbs/latest-blog3.png" className="cover-img" alt="" /></Link>
        </div>
        <div className="latest-blog__content">
          <span className="latest-blog__date font-14 mb-2">January 15, 2024</span>
          <h6 className="latest-blog__title fw-500 font-body font-16">
            <Link to="/blog-details">Phasellus sollicitudin massa aliquet ultricies condimentum.</Link>
          </h6>
        </div>
      </div>
    </div>
  );
}

export default RecentNews;
