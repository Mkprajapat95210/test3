import { Link } from 'react-router-dom';

interface ArticleItemProps {
  userThumbSrc: string;
  userName: string;
  tag1: string;
  tag2: string;
  date: string;
  title: string;
  description: string;
  articleThumbSrc: string;
}

function ArticleItem(props: ArticleItemProps) {
  return (
    <div className="article-item">
      <div className="article-item__inner d-flex position-relative">
        <div className="article-item__start">
          <div className="user-info">
            <div className="user-info__thumb">
              <img src={props.userThumbSrc} alt="" />
            </div>
            <span className="user-info__text mt-2 mb-1 font-14 text-heading">Posted by</span>
            <h6 className="user-info__name font-16 font-body fw-600 mb-0">
              {props.userName}
            </h6>
          </div>
        </div>
        <div className="article-item__center d-flex align-items-center">
          <div className="article-item__content">
            <div className="article-item__top flx-align">
              <Link to="/blog" className="article-item__tag font-14">{props.tag1}</Link>
              <Link to="/blog" className="article-item__tag font-14">{props.tag2}</Link>
              <span className="text-heading font-16 fw-500">{props.date}</span>
            </div>
            <h4 className="article-item__title mb-3">
              <Link to="/blog-details" className="link"> {props.title}</Link>
            </h4>
            <p className="article-item__desc">{props.description}</p>
          </div>

          <div className="article-item__thumb">
            <img src={props.articleThumbSrc} alt="" />
          </div>
        </div>
      </div>
      <div className="article-item__end flex-shrink-0">
        <Link to="/blog-details" className="btn-simple">Read More <span className="icon font-26"><i className="las la-arrow-right"></i></span> </Link>
      </div>
    </div>
  );
}
export default ArticleItem;