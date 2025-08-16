interface EarningCardProps {
  title: string;
  description?: string;
  amount: string;
  subDescription?: string;
}

interface CountryListItemProps {
  flagUrl: string;
  countryName: string;
  amount: string;
}

interface ProfileEarningTabProps {}

const EarningCard: React.FC<EarningCardProps> = ({ title, description, amount, subDescription }) => (
  <div className="earning-card position-relative z-index-1">
    <img src="/assets/images/gradients/testimonial-bg.png" alt="" className="hover-bg visible opacity-100" />
    <div>
      <h6 className="earning-card__title font-body font-16 mb-2 text-white fw-600">{title}</h6>
      {description && <p className="earning-card__text font-14 text-white fw-200">{description}</p>}
    </div>
    <div>
      <h5 className="earning-card__amount mb-1 mt-3 pt-3 border-top text-white">{amount}</h5>
      {subDescription && <p className="earning-card__text font-14 text-white fw-200">{subDescription}</p>}
    </div>
  </div>
);

const CountryListItem: React.FC<CountryListItemProps> = ({ flagUrl, countryName, amount }) => (
  <li className="country-list__item flx-between gap-2">
    <div className="country-list__content flx-align gap-2">
      <span className="country-list__flag">
        <img src={flagUrl} alt="" />
      </span>
      <span className="country-list__name">{countryName}</span>
    </div>
    <span className="country-list__amount">{amount}</span>
  </li>
);

const ProfileEarningTab: React.FC<ProfileEarningTabProps> = () => {
  const countryData = [
    { flagUrl: '/assets/images/thumbs/flag1.png', countryName: 'United States', amount: '$58.00' },
    { flagUrl: '/assets/images/thumbs/flag2.png', countryName: 'Maxico', amount: '$69.00' },
    { flagUrl: '/assets/images/thumbs/flag3.png', countryName: 'Brazil', amount: '$120.00' },
    { flagUrl: '/assets/images/thumbs/flag4.png', countryName: 'Canada', amount: '$25.00' },
    { flagUrl: '/assets/images/thumbs/flag5.png', countryName: 'Ireland', amount: '$85.00' },
    { flagUrl: '/assets/images/thumbs/flag6.png', countryName: 'Newzealand', amount: '$99.00' },
    { flagUrl: '/assets/images/thumbs/flag7.png', countryName: 'Spain', amount: '$89.00' },
    { flagUrl: '/assets/images/thumbs/flag8.png', countryName: 'Turkey', amount: '$72.00' },
    { flagUrl: '/assets/images/thumbs/flag9.png', countryName: 'Italy', amount: '$465.00' },
    { flagUrl: '/assets/images/thumbs/flag10.png', countryName: 'Argentina', amount: '$45.00' },
    { flagUrl: '/assets/images/thumbs/flag11.png', countryName: 'Maxico', amount: '$42.00' },
    { flagUrl: '/assets/images/thumbs/flag12.png', countryName: 'Newzealand', amount: '$89.00' },
  ];

  return (
    <div className="tab-pane fade" id="pills-earning" role="tabpanel" aria-labelledby="pills-earning-tab" tabIndex={0}>
      <div className="row gy-4">
        <div className="col-lg-4 col-sm-6">
          <EarningCard
            title="Procuring This Month"
            description="Sales earnings this month (March), after associated author fees, & before taxes:"
            amount="$6422"
            subDescription="All out Procuring after purchaser charge"
          />
        </div>
        <div className="col-lg-4 col-sm-6">
          <EarningCard
            title="Your Balance"
            amount="$6422"
            subDescription="Your Total Blance"
          />
        </div>
        <div className="col-lg-4 col-sm-6">
          <EarningCard
            title="Absolute Worth of Your Deals."
            description="Total Value of your sales, before taxes: "
            amount="$6422"
            subDescription="Total Value of Sale Before Fee"
          />
        </div>

        <div className="col-lg-8">
          <div className="dashboard-card">
            <div className="dashboard-card__header">
              <h6 className="dashboard-card__title mb-0">Item Sales</h6>
            </div>
            <div id="earningChart"></div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="dashboard-card">
            <div className="dashboard-card__header">
              <h6 className="dashboard-card__title mb-0">Top Countries</h6>
            </div>
            <ul className="country-list">
              {countryData.map((country, index) => (
                <CountryListItem key={index} {...country} />
              ))}
            </ul>
          </div>
        </div>

        <div className="col-lg-12">
          <div className="card common-card border shadow-none border-gray-five">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table text-body mt--24">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Item Sales Count</th>
                      <th>Earning</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td> Friday</td>
                      <td> 2</td>
                      <td> $5.31</td>
                    </tr>
                    <tr>
                      <td> Saturday</td>
                      <td> 6</td>
                      <td> $30.62</td>
                    </tr>
                    <tr>
                      <td> Sunday</td>
                      <td> 10</td>
                      <td> $100.34</td>
                    </tr>
                    <tr>
                      <td> Monday</td>
                      <td> 1</td>
                      <td> $21.24</td>
                    </tr>
                    <tr>
                      <td> Tuesday</td>
                      <td> 3</td>
                      <td> $32.56</td>
                    </tr>
                    <tr>
                      <td> Wednesday</td>
                      <td> 1</td>
                      <td> $5.15</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEarningTab;
