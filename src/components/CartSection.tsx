import { Link } from 'react-router-dom';
import CartItem from './CartItem';

interface CartSectionProps {}

function CartSection(props: CartSectionProps) {
  const cartItems = [
    {
      imageSrc: "/assets/images/thumbs/product-img2.png",
      productName: "Digital product name here",
      category: "WordPress",
      price: "$28.00",
      quantity: 2,
      total: "$56.00"
    },
    {
      imageSrc: "/assets/images/thumbs/product-img3.png",
      productName: "Digital product name here",
      category: "WordPress",
      price: "$28.00",
      quantity: 2,
      total: "$56.00"
    },
    {
      imageSrc: "/assets/images/thumbs/product-img4.png",
      productName: "Digital product name here",
      category: "WordPress",
      price: "$28.00",
      quantity: 3,
      total: "$96.00"
    }
  ];

  return (
    <div className="cart padding-y-120">
      <div className="container">
        <div className="cart-content">
          <div className="table-responsive">
            <table className="table style-two">
              <thead>
                <tr>
                  <th>Product Details</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <CartItem
                    key={index}
                    imageSrc={item.imageSrc}
                    productName={item.productName}
                    category={item.category}
                    price={item.price}
                    quantity={item.quantity}
                    total={item.total}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-content__bottom flx-between gap-2">
            <Link to="/all-product" className="btn btn-outline-light flx-align gap-2 pill btn-lg">
              <span className="icon line-height-1 font-20"><i className="las la-arrow-left"></i></span>
              Continue Shopping
            </Link>
            <Link to="/cart-personal" className="btn btn-main flx-align gap-2 pill btn-lg">
              Next
              <span className="icon line-height-1 font-20"><i className="las la-arrow-right"></i></span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartSection;