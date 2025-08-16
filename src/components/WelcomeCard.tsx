interface WelcomeCardProps {}

function WelcomeCard(props: WelcomeCardProps) {
  return (
    <div className="welcome-card h-100">
      <div className="text-center">
        <img src="/assets/images/thumbs/price-vector.png" alt="" className="price-vector" />
      </div>
      <div className="pricing-plan-three-item active hover-bg-main">
        <img src="/assets/images/gradients/price-hover-bg.png" alt="" className="hover-bg" />
        <div className="plan-tab">
          <div className="mb-32">
            <h4 className="text-white mb-2 fw-600"> Welcome Back</h4>
            <p className="text-white mb-32 fw-300">Choose your best plan</p>
          </div>
          <ul className="nav tab-gradient nav-pills mb-3" id="pills-tab-three" role="tablist">
            <li className="nav-item" role="presentation">
              <button className="nav-link font-18 font-heading pill text-white fw-600 active" id="pills-monthly-tab" data-bs-toggle="pill" data-bs-target="#pills-monthly" type="button" role="tab" aria-controls="pills-monthly" aria-selected="true">monthly</button>
            </li>
            <li className="nav-item" role="presentation">
              <button className="nav-link font-18 font-heading pill text-white fw-600" id="pills-yearly-tab" data-bs-toggle="pill" data-bs-target="#pills-yearly" type="button" role="tab" aria-controls="pills-yearly" aria-selected="false">yearly</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default WelcomeCard;
