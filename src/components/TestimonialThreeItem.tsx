interface TestimonialThreeItemProps {
  desc: string;
  name: string;
  location: string;
  rating: number;
}

function TestimonialThreeItem(props: TestimonialThreeItemProps) {
  const { desc, name, location, rating } = props;

  const renderStars = (num: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <li key={i} className="star-rating__item font-20">
          <i className="las la-star"></i>
        </li>
      );
    }
    return stars;
  };

  return (
    <div className="testimonial-three-item">
      <img src="/assets/images/icons/testi-quote.svg" alt="" className="testimonial-three-item__quote" />
      <p className="testimonial-three-item__desc fw-500 mb-24 text-heading mt-3">{desc}</p>
      <h6 className="testimonial-three-item__name mb-2">{name}</h6>
      <span className="testimonial-three-item__text mb-2 font-18">{location}</span>
      <ul className="star-rating">
        {renderStars(rating)}
      </ul>
    </div>
  );
}

export default TestimonialThreeItem;
