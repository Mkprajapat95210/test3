import ProductItem from '../products/ProductItem';
import { Link } from 'react-router-dom';

interface Product {
  imageSrc: string;
  title: string;
  author: string;
  authorProfileLink: string;
  price: string;
  prevPrice: string;
  sales: string;
  rating: number;
  ratingCount: number;
  productDetailsLink: string;
  liveDemoLink: string;
}

interface ResourceSectionProps {
  products: Product[];
}

const ResourceSection: React.FC<ResourceSectionProps> = ({ products }) => {
  return (
    <section className="resource style-two padding-y-120 section-bg position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/element-moon1.png" alt="" className="element one" />
      <img src="/assets/images/shapes/curve-pattern3.png" alt="" className="d-none position-absolute end-0 top-0 z-index--1" />
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner w-lg">
            <h3 className="section-heading__title">Free Resources</h3>
            <p className="section-heading__desc">Every month we pick some best products for you. This month's best web themes &amp; templates have arrived, chosen by our content specialists.</p>
          </div>
          <Link to="#" className="btn btn-main btn-lg pill">View All Items</Link>
        </div>
        <div className="resource-slider gy-4">
          {products.map((product, index) => (
            <ProductItem key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourceSection;