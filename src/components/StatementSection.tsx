import StatementItem from './StatementItem';
import StatementTable from './StatementTable';

interface StatementSectionProps {
}

function StatementSection(props: StatementSectionProps) {
  const totalEarningItems = [
    { text: 'My Funds', amount: '$0.00' },
    { text: 'Earnings', amount: '$0.00' },
    { text: 'Tax Withheld', amount: '$0.00' },
    { text: 'Fees', amount: '$0.00' },
  ];

  const monthlyEarningsItems = [
    { text: 'My Funds', amount: '$0.00' },
    { text: 'Earnings', amount: '$0.00' },
    { text: 'Tax Withheld', amount: '$0.00' },
    { text: 'Fees', amount: '$0.00' },
  ];

  const tableData = Array(9).fill({
    date: '2022-12-31 03:36 AM',
    orderId: '#DR54745425478',
    type: 'WordPress',
    price: '59.00 USD',
  });

  return (
    <div className="row gy-4">
      <div className="col-lg-6">
        <StatementItem title="Total Earning" items={totalEarningItems} />
      </div>
      <div className="col-lg-6">
        <StatementItem title="Monthly Earnings" items={monthlyEarningsItems} />
      </div>
      <div className="col-12">
        <StatementTable data={tableData} />
      </div>
    </div>
  );
}

export default StatementSection;