import { Link } from 'react-router-dom';

interface PopularTagsProps {}

function PopularTags(props: PopularTagsProps) {
  return (
    <div className="common-sidebar">
      <h6 className="common-sidebar__title"> Popular Tags </h6>
      <ul className="tag-list flx-align gap-2">
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Digital</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Template</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Web Design</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">SaaS</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Products</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">App</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Development</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">UI/UX</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Marketing</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">HTML</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Web App</Link>
        </li>
        <li className="tag-list__item">
          <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Design</Link>
        </li>
      </ul>
    </div>
  );
}

export default PopularTags;
