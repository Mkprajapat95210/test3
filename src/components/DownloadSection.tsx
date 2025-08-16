import DownloadItem from './DownloadItem';

interface DownloadSectionProps {
}

function DownloadSection(props: DownloadSectionProps) {
  return (
    <div className="row gy-4">
      <div className="col-lg-12">
        <div className="search-box">
          <input type="text" className="common-input common-input--lg pill border border-gray-five" placeholder="Search Your Downloads" />
          <button type="submit" className="btn btn-main btn-icon icon border-0"><img src="/assets/images/icons/search.svg" alt="" /></button>
        </div>
      </div>
      <div className="col-lg-12">
        <div className="download-wrapper bg-white border border-gray-five">
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected1.png"
            title="CityScape - Real Estate HTML Template"
            licenseType="Tools License"
            checkboxId="notifiedd"
          />
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected2.png"
            title="FixTurbo - Car Repairing HTML Template"
            licenseType="Tools License"
            checkboxId="notified"
          />
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected1.png"
            title="CityScape - Real Estate HTML Template"
            licenseType="Tools License"
            checkboxId="notifiedddd"
          />
          <DownloadItem
            imageSrc="/assets/images/thumbs/rejected2.png"
            title="FixTurbo - Car Repairing HTML Template"
            licenseType="Tools License"
            checkboxId="notifieds"
          />
        </div>
      </div>
    </div>
  );
}

export default DownloadSection;