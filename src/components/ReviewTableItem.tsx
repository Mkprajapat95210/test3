import { Link } from 'react-router-dom';

interface ReviewTableItemProps {
  productImage: string;
  productName: string;
  productLink: string;
  date: string;
  userName: string;
  userComment: string;
  rating: number;
}

const ReviewTableItem: React.FC<ReviewTableItemProps> = ({
  productImage,
  productName,
  productLink,
  date,
  userName,
  userComment,
  rating,
}) => {
  return (
    <tr>
      <td>
        <div className="review-product d-flex align-items-center gap-2">
          <div className="review-product__thumb flex-shrink-0">
            <img src={productImage} alt="" />
          </div>
          <div className="review-product__content">
            <h6 className="review-product__name font-15 fw-500 mb-0">
              <Link to={productLink} className="link">
                {productName}
              </Link>
            </h6>
            <span className="review-product__date font-12">{date}</span>
          </div>
        </div>
      </td>
      <td>
        <div className="product-user font-12">
          <strong className="fw-600 text-heading d-block">{userName}</strong>
          <span>{userComment}</span>
        </div>
      </td>
      <td>
        <ul className="star-rating justify-content-center">
          {[...Array(rating)].map((_, i) => (
            <li key={i} className="star-rating__item font-16">
              <i className="fas fa-star"></i>
            </li>
          ))}
        </ul>
      </td>
      <td>
        <Link to="#" className="btn btn-main">
          <i className="fa fa-reply"></i>
        </Link>
      </td>
    </tr>
  );
};

export default ReviewTableItem;
