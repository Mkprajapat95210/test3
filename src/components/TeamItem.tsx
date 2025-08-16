import { Link } from 'react-router-dom';

interface TeamItemProps {
  imgSrc: string;
  name: string;
  designation: string;
}

function TeamItem(props: TeamItemProps) {
  const { imgSrc, name, designation } = props;
  return (
    <div className="team-item shadow-sm mb-2">
      <div className="team-item__thumb">
        <img src={imgSrc} alt="" className="cover-img" />
      </div>
      <div className="team-item__content">
        <Link to="#" className="btn btn-black btn-icon btn-icon--sm ms-auto"> <i className="las la-plus"></i> </Link>
        <h6 className="team-item__name mb-2"><Link to="#" className="link hover-text-main">{name}</Link></h6>
        <span className="team-item__designation text-heading fw-500">{designation}</span>
      </div>
    </div>
  );
}

export default TeamItem;
