interface AdvisorProps {
  thumbSrc: string;
  name: string;
  designation: string;
  description: string;
}

function Advisor(props: AdvisorProps) {
  return (
    <div className="advisor p-3 p-lg-4 mt-40 mb-64 section-bg d-flex flex-sm-row flex-column align-items-start gap-md-4 gap-3">
      <div className="advisor__thumb flex-shrink-0">
        <img src={props.thumbSrc} alt="" />
      </div>
      <div className="advisor__content flex-grow-1">
        <h6 className="advisor__name font-18 mb-2">{props.name}</h6>
        <span className="advisor__designation text-heading mb-3 fw-500">{props.designation}</span>
        <p className="advisor__desc">{props.description}</p>
      </div>
    </div>
  );
}
export default Advisor;