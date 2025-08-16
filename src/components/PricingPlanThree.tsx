import PricingPlanThreeItem from './PricingPlanThreeItem';
import WelcomeCard from './WelcomeCard';

interface PricingPlanThreeProps {}

function PricingPlanThree(props: PricingPlanThreeProps) {
  const commonFeatures = [
    'Up to 30 members',
    'Collaboration',
    'Project management',
    'Case management',
    'Process management',
    'Workflow management',
    'Team management',
  ];

  const monthlyPlans = [
    {
      iconSrc: '/assets/images/icons/price-icon1.svg',
      title: 'Startup',
      price: '$1589.00',
      period: '/Per Month',
      desc: 'Essential services for startups and small businesses seeking.',
      features: commonFeatures,
      popular: false,
    },
    {
      iconSrc: '/assets/images/icons/price-icon2.svg',
      title: 'Professional',
      price: '$1689.00',
      period: '/Per Month',
      desc: 'Essential services for startups and small businesses seeking.',
      features: commonFeatures,
      popular: true,
    },
    {
      iconSrc: '/assets/images/icons/price-icon3.svg',
      title: 'Premium Plan',
      price: '$1789.00',
      period: '/Per Month',
      desc: 'Essential services for startups and small businesses seeking.',
      features: commonFeatures,
      popular: false,
    },
  ];

  const yearlyPlans = [
    {
      iconSrc: '/assets/images/icons/price-icon1.svg',
      title: 'Startup',
      price: '$1589.00',
      period: '/Per Month',
      desc: 'Essential services for startups and small businesses seeking.',
      features: commonFeatures,
      popular: false,
    },
    {
      iconSrc: '/assets/images/icons/price-icon2.svg',
      title: 'Professional',
      price: '$1689.00',
      period: '/Per Month',
      desc: 'Essential services for startups and small businesses seeking.',
      features: commonFeatures,
      popular: true,
    },
    {
      iconSrc: '/assets/images/icons/price-icon3.svg',
      title: 'Premium Plan',
      price: '$1789.00',
      period: '/Per Month',
      desc: 'Essential services for startups and small businesses seeking.',
      features: commonFeatures,
      popular: false,
    },
  ];

  return (
    <section className="pricing-plan-three padding-y-120 position-relative z-index-1">
      <div className="container container-two">
        <div className="section-heading">
          <h3 className="section-heading__title">Flexible Plans For your Business growth</h3>
          <p className="section-heading__desc">Many desktop publishing packages and web page editors now use orem many web sites still in their infancy.</p>
        </div>
        <div className="row gy-4">
          <div className="col-xl-3 col-sm-6 mx-auto">
            <WelcomeCard />
          </div>
          <div className="col-xl-9">
            <div className="tab-content" id="pills-tabContent">
              <div className="tab-pane fade show active" id="pills-monthly" role="tabpanel" aria-labelledby="pills-monthly-tab" tabIndex={0}>
                <div className="row gy-4">
                  {monthlyPlans.map((plan, index) => (
                    <div key={index} className="col-lg-4 col-sm-6">
                      <PricingPlanThreeItem {...plan} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="tab-pane fade" id="pills-yearly" role="tabpanel" aria-labelledby="pills-yearly-tab" tabIndex={0}>
                <div className="row gy-4">
                  {yearlyPlans.map((plan, index) => (
                    <div key={index} className="col-lg-4 col-sm-6">
                      <PricingPlanThreeItem {...plan} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingPlanThree;
