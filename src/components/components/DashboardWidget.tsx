interface DashboardWidgetProps {
  iconSrc: string;
  iconActiveSrc?: string;
  shapeOneSrc: string;
  shapeTwoSrc: string;
  number: string;
  text: string;
  chartIconSrc: string;
}

function DashboardWidget(props: DashboardWidgetProps) {
  const { iconSrc, shapeOneSrc, shapeTwoSrc, number, text, chartIconSrc } = props;
  return (
    <div className="col-xl-3 col-sm-6">
      <div className="dashboard-widget">
        <img src={shapeOneSrc} alt="" className="dashboard-widget__shape one" />
        <img src={shapeTwoSrc} alt="" className="dashboard-widget__shape two" />
        <span className="dashboard-widget__icon">
          <img src={iconSrc} alt="" />
        </span>
        <div className="dashboard-widget__content flx-between gap-1 align-items-end">
          <div>
            <h4 className="dashboard-widget__number mb-1 mt-3">{number}</h4>
            <span className="dashboard-widget__text font-14">{text}</span>
          </div>
          <img src={chartIconSrc} alt="" />
        </div>
      </div>
    </div>
  );
}

export default DashboardWidget;
