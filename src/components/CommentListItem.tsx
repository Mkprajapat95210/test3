import { Link } from 'react-router-dom';

interface CommentListItemProps {
  thumbSrc: string;
  name: string;
  date: string;
  description: string;
  isReply?: boolean;
}

function CommentListItem(props: CommentListItemProps) {
  return (
    <li className="comment-list__item d-flex align-items-start gap-sm-4 gap-3">
      <div className="comment-list__thumb flex-shrink-0">
        <img src={props.thumbSrc} className="cover-img" alt="" />
      </div>
      <div className="comment-list__content">
        <div className="flx-between gap-2 align-items-start">
          <div>
            <h6 className="comment-list__name font-18 mb-sm-2 mb-1">{props.name}</h6>
            <span className="comment-list__date font-14">{props.date}</span>
          </div>
          <Link className="comment-list__reply fw-500 flx-align gap-2 hover-text-decoration-underline" to="#comment-box">
            Reply
            <span className="icon"><img src="/assets/images/icons/reply-icon.svg" alt="" /></span>
          </Link>
        </div>
        <p className="comment-list__desc mt-3">{props.description}</p>
      </div>
    </li>
  );
}
export default CommentListItem;