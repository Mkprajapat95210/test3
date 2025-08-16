interface BadgeImage {
  src: string;
  title: string;
}

interface FollowItemProps {
  authorName: string;
  authorThumb: string;
  itemsCount: number;
  followersCount: number;
  memberSince: string;
  availableForFreelance: boolean;
  sales: number;
  ratings: number;
  badgeImages: BadgeImage[];
}

function FollowItem(props: FollowItemProps) {
  const { authorName, authorThumb, itemsCount, followersCount, memberSince, availableForFreelance, sales, ratings, badgeImages } = props;

  return (
    <div className="follow-item">
      <div className="follow-item__author">
        <div className="d-flex align-items-start gap-2">
          <div className="author-details__thumb flex-shrink-0">
            <img src={authorThumb} alt="" />
          </div>
          <div className="author-details__content">
            <h6 className="author-details__name font-18 mb-2">{authorName}</h6>
            <ul className="badge-list badge-list--sm flx-align gap-1 mt-3 ms-0">
              {badgeImages.map((badge, index) => (
                <li key={index} className="badge-list__item" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title={badge.title}>
                  <img src={badge.src} alt="" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="follow-item__meta">
        <strong className="font-11 fw-600 text-heading">
          {itemsCount} Items
          <br />
          {followersCount} Followers
          <br />
          Member Since: {memberSince}
          <br />
          {availableForFreelance ? 'Available for freelance work' : 'Not available for freelance work'}
        </strong>
      </div>
      <div className="follow-item__sales">
        <div className="sales">
          <span className="sales__text mb-1 font-13 text-heading fw-500">Sales</span>
          <h6 className="sales__amount mb-0 font-body">{sales.toLocaleString()}</h6>
          <ul className="star-rating mt-2">
            <li className="star-rating__item font-11"><i className="fas fa-star"></i></li>
            <li className="star-rating__item font-11"><i className="fas fa-star"></i></li>
            <li className="star-rating__item font-11"><i className="fas fa-star"></i></li>
            <li className="star-rating__item font-11"><i className="fas fa-star"></i></li>
            <li className="star-rating__item font-11"><i className="fas fa-star"></i></li>
          </ul>
          <span className="star-rating__text text-heading font-12 fw-500"> {ratings} ratings</span>
        </div>
      </div>
      <button type="button" className="btn btn-main pill px-4">Follow</button>
    </div>
  );
}

export default FollowItem;
