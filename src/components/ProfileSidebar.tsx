import { Link } from 'react-router-dom';

interface SocialIconProps {
  platform: string;
  url: string;
  iconClass: string;
}

interface FeaturedItemProps {
  productImage: string;
  productLink: string;
  title: string;
  purchases: number;
  rating: number;
  ratingCount: number;
}

interface ProfileSidebarProps {}

const SocialIcon: React.FC<SocialIconProps> = ({ platform, url, iconClass }) => (
  <li className="social-icon-list__item">
    <a href={url} className="social-icon-list__link flx-center bg-white border-white text-heading font-18">
      <i className={iconClass}></i>
    </a>
  </li>
);

const FeaturedItem: React.FC<FeaturedItemProps> = ({ productImage, productLink, title, purchases, rating, ratingCount }) => (
  <div className="featured-item d-flex align-items-center gap-4">
    <div className="featured-item__thumb">
      <Link to={productLink} className="link">
        <img src={productImage} alt="" />
      </Link>
    </div>
    <div className="featured-item__content">
      <h6 className="featured-item__title mb-2">
        <Link to={productLink} className="link">
          {title}
        </Link>
      </h6>
      <span className="featured-item__text mb-2 text-heading fw-500">{purchases} Purchases</span>
      <div className="d-flex align-items-center gap-1">
        <ul className="star-rating">
          {[...Array(5)].map((_, i) => (
            <li key={i} className="star-rating__item font-11">
              <i className="fas fa-star"></i>
            </li>
          ))}
        </ul>
        <span className="star-rating__text text-body font-14"> {rating}.0 </span>
        <span className="star-rating__text text-body font-14"> ({ratingCount})</span>
      </div>
    </div>
  </div>
);

const ProfileSidebar: React.FC<ProfileSidebarProps> = () => {
  const badgeItems = Array(8).fill(null).map((_, i) => `/assets/images/thumbs/badge${i + 1}.png`);

  return (
    <div className="profile-sidebar">
      <div className="profile-sidebar__item">
        <h5 className="mb-4">Featured Items</h5>
        <FeaturedItem
          productImage="/assets/images/thumbs/featured-item-img.png"
          productLink="/product-details"
          title="Personal portfolio one page template"
          purchases={250}
          rating={5.0}
          ratingCount={116}
        />

        <div className="profile-sidebar__author">
          <div className="author-details p-0 border-0 mt-0">
            <div className="d-flex align-items-center gap-2">
              <div className="author-details__thumb flex-shrink-0">
                <img src="/assets/images/thumbs/author-details-img.png" alt="" />
              </div>
              <div className="author-details__content">
                <h6 className="author-details__name font-18 mb-2">Oviousdev</h6>
                <span className="d-flex align-items-center gap-1">
                  <span className="star-rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="star-rating__item font-11">
                        <i className="fas fa-star"></i>
                      </span>
                    ))}
                  </span>
                  <span className="star-rating__text text-body"> 5.0</span>
                </span>
              </div>
            </div>
            <ul className="badge-list flx-align gap-2 mt-3">
              {badgeItems.map((src, index) => (
                <li key={index} className="badge-list__item" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Badge Info">
                  <img src={src} alt="" />
                </li>
              ))}
            </ul>
            <Link to="/profile" className="btn btn-outline-light w-100 pill mt-32 fw-600">
              Total 89 Items
            </Link>
          </div>
        </div>
      </div>
      <div className="profile-sidebar__item">
        <h5 className="profile-sidebar__title">Email to Support</h5>
        <form action="#">
          <div className="row gy-4">
            <div className="col-12">
              <label htmlFor="emailsId" className="form-label mb-2 font-18 fw-500">Email</label>
              <input type="email" className="common-input radius-8 common-input--md" id="emailsId" placeholder="dpmarket@gmail.com" />
            </div>
            <div className="col-12">
              <label htmlFor="messagesId" className="form-label mb-2 font-18 fw-500">Message</label>
              <textarea className="common-input radius-8" id="messagesId" placeholder="Write Message"></textarea>
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-main btn-md w-100">Send</button>
            </div>
          </div>
        </form>
      </div>
      <div className="profile-sidebar__item">
        <h5 className="profile-sidebar__title">Social Profile</h5>
        <ul className="social-icon-list">
          <SocialIcon platform="facebook" url="https://www.facebook.com/" iconClass="fab fa-facebook-f" />
          <SocialIcon platform="twitter" url="https://www.twitter.com/" iconClass="fab fa-twitter" />
          <SocialIcon platform="linkedin" url="https://www.linkedin.com/" iconClass="fab fa-linkedin-in" />
          <SocialIcon platform="pinterest" url="https://www.pinterest.com/" iconClass="fab fa-pinterest-p" />
          <SocialIcon platform="youtube" url="https://www.pinterest.com/" iconClass="fab fa-youtube" />
        </ul>
      </div>
    </div>
  );
};

export default ProfileSidebar;
