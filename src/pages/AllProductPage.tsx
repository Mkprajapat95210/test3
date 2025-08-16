import Header from '../components/layout/Header';
import MobileMenu from '../components/layout/MobileMenu';
import BreadcrumbOne from '../components/sections/BreadcrumbOne';
import FilterTab from '../components/products/FilterTab';
import ProductFilterForm from '../components/products/ProductFilterForm';
import FilterSidebar from '../components/products/FilterSidebar';
import ProductGrid from '../components/products/ProductGrid';
import Pagination from '../components/common/Pagination';
import ResourceSection from '../components/sections/ResourceSection';
import BrandSection from '../components/sections/BrandSection';
import Footer from '../components/layout/Footer';
import BottomFooter from '../components/layout/BottomFooter';

// Define a common interface for product data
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

const dummyProducts: Product[] = [
  { imageSrc: "/assets/images/thumbs/product-img1.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$120", prevPrice: "$259", sales: "1200 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img2.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$129", prevPrice: "$236", sales: "100 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img3.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$79", prevPrice: "$99", sales: "900 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img4.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$59", prevPrice: "$129", sales: "1225 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img5.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$99", prevPrice: "$129", sales: "1300 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img6.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$129", prevPrice: "$256", sales: "200 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img7.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$129", prevPrice: "$259", sales: "500 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img8.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$79", prevPrice: "$99", sales: "2100 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img9.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$79", prevPrice: "$99", sales: "2100 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img10.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$79", prevPrice: "$99", sales: "2100 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img11.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$79", prevPrice: "$99", sales: "2100 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img12.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$79", prevPrice: "$99", sales: "2100 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
];

const dummyResourceProducts: Product[] = [
  { imageSrc: "/assets/images/thumbs/product-img1.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$120", prevPrice: "$259", sales: "1200 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img2.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$100", prevPrice: "$130", sales: "952 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img3.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$160", prevPrice: "$000", sales: "1000 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img4.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$250", prevPrice: "$300", sales: "320 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
  { imageSrc: "/assets/images/thumbs/product-img5.png", title: "SaaS dashboard digital products Title here", author: "themepix", authorProfileLink: "/profile", price: "$65", prevPrice: "$85", sales: "1001 Sales", rating: 5, ratingCount: 16, productDetailsLink: "/product-details", liveDemoLink: "/product-details" },
];

interface AllProductPageProps {}

const AllProductPage: React.FC<AllProductPageProps> = () => {
  return (
    <>
      <div className="loader-mask">
        <div className="loader">
          <div></div>
          <div></div>
        </div>
      </div>
      <div className="overlay"></div>
      <div className="side-overlay"></div>
      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>

      <MobileMenu />
      <Header />
      <BreadcrumbOne />

      <section className="all-product padding-y-120">
        <div className="container container-two">
          <div className="row">
            <div className="col-lg-12">
              <FilterTab />
              <ProductFilterForm />
            </div>
            <div className="col-xl-3 col-lg-4">
              <FilterSidebar />
            </div>
            <div className="col-xl-9 col-lg-8">
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane fade show active" id="pills-product" role="tabpanel" aria-labelledby="pills-product-tab" tabIndex={0}>
                  <ProductGrid products={dummyProducts} />
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestMatch" role="tabpanel" aria-labelledby="pills-bestMatch-tab" tabIndex={0}>
                  <ProductGrid products={dummyProducts} /> 
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestRating" role="tabpanel" aria-labelledby="pills-bestRating-tab" tabIndex={0}>
                  <ProductGrid products={dummyProducts} /> 
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-trending" role="tabpanel" aria-labelledby="pills-trending-tab" tabIndex={0}>
                  <ProductGrid products={dummyProducts} /> 
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestOffers" role="tabpanel" aria-labelledby="pills-bestOffers-tab" tabIndex={0}>
                  <ProductGrid products={dummyProducts} /> 
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestSelling" role="tabpanel" aria-labelledby="pills-bestSelling-tab" tabIndex={0}>
                  <ProductGrid products={dummyProducts} /> 
                  <Pagination />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResourceSection products={dummyResourceProducts} />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default AllProductPage;