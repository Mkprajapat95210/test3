import { Link } from 'react-router-dom';
import ArticleItem from './ArticleItem';

function ArticleSection() {
  return (
    <section className="article padding-y-120 section-bg">
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner">
            <h3 className="section-heading__title">Browse all latest blogs and articles</h3>
          </div>
          <Link to="/blog" className="btn btn-outline-light btn-lg pill">Browse All Articles</Link>
        </div>
        <div className="article-item-wrapper">
          <ArticleItem
            userThumbSrc="/assets/images/thumbs/user-info-img1.png"
            userName="Ralph Edwards"
            tag1="Startup"
            tag2="Marketing"
            date="June 24, 2024"
            title="Data-Driven Insights Unlock The Hidden Potential"
            description="Etiam id euismod odio. Ut euismod sem a lacus ringill a hendrerit. facilisi orbi a arcu turpis..."
            articleThumbSrc="/assets/images/thumbs/blog1.png"
          />
          <ArticleItem
            userThumbSrc="/assets/images/thumbs/user-info-img2.png"
            userName="Jacob Jones"
            tag1="Startup"
            tag2="Marketing"
            date="June 24, 2024"
            title="we offer best training for individuals and teams"
            description="Etiam id euismod odio. Ut euismod sem a lacus ringill a hendrerit. facilisi orbi a arcu turpis..."
            articleThumbSrc="/assets/images/thumbs/blog2.png"
          />
          <ArticleItem
            userThumbSrc="/assets/images/thumbs/user-info-img1.png"
            userName="Jenny Wilson"
            tag1="Startup"
            tag2="Marketing"
            date="June 24, 2024"
            title="The analytics feature is like having a personal fortune."
            description="Etiam id euismod odio. Ut euismod sem a lacus ringill a hendrerit. facilisi orbi a arcu turpis..."
            articleThumbSrc="/assets/images/thumbs/blog3.png"
          />
        </div>
      </div>
    </section>
  );
}
export default ArticleSection;