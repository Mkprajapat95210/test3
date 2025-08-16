import { Link } from 'react-router-dom';
import PaymentMethodSlider from './PaymentMethodSlider';
import CardDetailsForm from './CardDetailsForm';

interface CartPaymentProps {}

export default function CartPayment(props: CartPaymentProps) {
  return (
    <section className="cart-payment padding-y-120 overflow-hidden">
      <div className="container container-two">
        <PaymentMethodSlider />
        <CardDetailsForm />
        <div className="cart-content__bottom flx-between gap-2">
          <Link to="/cart-personal" className="btn btn-outline-light flx-align gap-2 pill btn-lg">
            <span className="icon line-height-1 font-20"><i className="las la-arrow-left"></i></span>
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}