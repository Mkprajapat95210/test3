import ProductItem from './ProductItem';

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

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="row gy-4 list-grid-wrapper">
      {products.map((product, index) => (
        <div key={index} className="col-xl-4 col-sm-6">
          <ProductItem {...product} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;