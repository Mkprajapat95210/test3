import DownloadItem from './DownloadItem';

interface ProfileDownloadTabProps {}

const downloadData = [
  {
    imageSrc: '/assets/images/thumbs/rejected1.png',
    title: 'CityScape - Real Estate HTML Template',
    licenseText: 'Tools License',
    isNotified: true,
    ratings: 5,
    checkboxId: 'notifiedd',
  },
  {
    imageSrc: '/assets/images/thumbs/rejected2.png',
    title: 'FixTurbo - Car Repairing HTML Template',
    licenseText: 'Tools License',
    isNotified: false,
    ratings: 5,
    checkboxId: 'notified',
  },
  {
    imageSrc: '/assets/images/thumbs/rejected1.png',
    title: 'CityScape - Real Estate HTML Template',
    licenseText: 'Tools License',
    isNotified: true,
    ,ratings: 5,
    checkboxId: 'notifiedddd',
  },
  {
    imageSrc: '/assets/images/thumbs/rejected2.png',
    title: 'FixTurbo - Car Repairing HTML Template',
    licenseText: 'Tools License',
    isNotified: false,
    ratings: 5,
    checkboxId: 'notifieds',
  },
];

const ProfileDownloadTab: React.FC<ProfileDownloadTabProps> = () => {
  return (
    <div className="tab-pane fade" id="pills-download" role="tabpanel" aria-labelledby="pills-download-tab" tabIndex={0}>
      <div className="row gy-4">
        <div className="col-lg-12">
          <div className="search-box">
            <input type="text" className="common-input common-input--lg pill border border-gray-five" placeholder="Search Your Downloads" />
            <button type="submit" className="btn btn-main btn-icon icon border-0">
              <img src="/assets/images/icons/search.svg" alt="" />
            </button>
          </div>
        </div>
        <div className="col-lg-12">
          <div className="download-wrapper ">
            {downloadData.map((item, index) => (
              <DownloadItem key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDownloadTab;
