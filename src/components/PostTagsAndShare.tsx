import { Link } from 'react-router-dom';
import SocialIconList from './SocialIconList';

interface PostTagsAndShareProps {}

function PostTagsAndShare(props: PostTagsAndShareProps) {
  return (
    <div className="flx-between gap-2 mb-40 mt-40">
      <div className="post-tag flx-align gap-3">
        <span className="post-tag__text text-heading fw-500">Post Tag: </span>
        <ul className="post-tag__list flx-align gap-2">
          <li className="post-tag__item">
            <Link to="/blog" className="post-tag__link font-14 text-heading pill fw-500">Business</Link>
          </li>
          <li className="post-tag__item">
            <Link to="/blog" className="post-tag__link font-14 text-heading pill fw-500">Marketing</Link>
          </li>
          <li className="post-tag__item">
            <Link to="/blog" className="post-tag__link font-14 text-heading pill fw-500">Strategy</Link>
          </li>
        </ul>
      </div>
      <div className="socail-share flx-align gap-3">
        <span className="socail-share__text text-heading fw-500">Share On: </span>
        <SocialIconList colorfulStyle={true} />
      </div>
    </div>
  );
}

export default PostTagsAndShare;
