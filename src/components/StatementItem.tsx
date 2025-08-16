interface StatementItemProps {
  title: string;
  items: Array<{ text: string; amount: string; }>;
}

function StatementItem(props: StatementItemProps) {
  return (
    <div className="statement-item card common-card border border-gray-five">
      <div className="card-body">
        <div className="statement-item__header">
          <h6 className="statement-item__title">{props.title}</h6>
        </div>
        <ul className="statement-list">
          {props.items.map((item, index) => (
            <li key={index} className="statement-list__item text-center">
              <span className="statement-list__text font-13">{item.text}</span>
              <h6 className="statement-list__amount mb-0 mt-1 fw-600">{item.amount}</h6>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StatementItem;