import { Link } from 'react-router-dom';

interface ProfileContentProps {}

const ProfileContent: React.FC<ProfileContentProps> = () => {
  const followerImages = [
    '/assets/images/thumbs/follower1.png',
    '/assets/images/thumbs/follower2.png',
    '/assets/images/thumbs/follower3.png',
    '/assets/images/thumbs/follower4.png',
    '/assets/images/thumbs/follower5.png',
    '/assets/images/thumbs/follower6.png',
    '/assets/images/thumbs/follower7.png',
    '/assets/images/thumbs/follower8.png',
    '/assets/images/thumbs/follower3.png',
  ];

  const AboutSection = () => (
    <div className="profile-content__item">
      <h5 className="profile-content__title mb-2">About us</h5>
      <p className="profile-content__desc">
        At Dpmarket, our journey began in 2018 with a singular mission: to craft innovative digital products that empower
        businesses in the ever-evolving landscape of the digital world. With a passion for technology and a commitment
        to excellence, we have steadily grown into a trusted name in the realm of digital solutions.
      </p>
    </div>
  );

  const OurVisionSection = () => (
    <div className="profile-content__item">
      <h5 className="profile-content__title mb-2">Our Vision</h5>
      <p className="profile-content__desc">
        At Dpmarket, our journey began in 2018 with a singular mission: to craft innovative digital products that empower
        businesses in the ever-evolving landscape of the digital world. With a passion for technology and a commitment
        to excellence, we have steadily grown into a trusted name in the realm of digital solutions.
      </p>
    </div>
  );

  const OurExpertiseSection = () => (
    <div className="profile-content__item">
      <h5 className="profile-content__title mb-2">Our Expertise</h5>
      <p className="profile-content__desc">
        At Dpmarket, our journey began in 2018 with a singular mission: to craft innovative digital products that empower
        businesses in the ever-evolving landscape of the digital world. With a passion for technology and a commitment
        to excellence, we have steadily grown into a trusted name in the realm of digital solutions.
      </p>
    </div>
  );

  const OurCommitmentSection = () => (
    <div className="profile-content__item">
      <h5 className="profile-content__title mb-2">Our Commitment to Quality</h5>
      <p className="profile-content__desc">
        At Dpmarket, our journey began in 2018 with a singular mission: to craft innovative digital products that empower
        businesses in the ever-evolving landscape of the digital world. With a passion for technology and a commitment
        to excellence, we have steadily grown into a trusted name in the realm of digital solutions.
      </p>
    </div>
  );

  const OurPortfolioSection = () => (
    <div className="profile-content__item">
      <h5 className="profile-content__title mb-2">Our Portfolio</h5>
      <p className="profile-content__desc">
        At Dpmarket, our journey began in 2018 with a singular mission: to craft innovative digital products that empower
        businesses in the ever-evolving landscape of the digital world. With a passion for technology and a commitment
        to excellence, we have steadily grown into a trusted name in the realm of digital solutions.
      </p>
    </div>
  );

  const GetSupportSection = () => (
    <div className="profile-content__item">
      <h5 className="profile-content__title mb-2">Get Support</h5>
      <p className="profile-content__desc">
        At Dpmarket, our journey began in 2018 with a singular mission: to craft innovative digital products that empower
        businesses in the ever-evolving landscape of the digital world. With a passion for technology and a commitment
        to excellence, we have steadily grown into a trusted name in the realm of digital solutions.
      </p>
    </div>
  );

  return (
    <div className="profile-content">
      <div className="profile-content__inner">
        <div className="profile-content__thumb mb-lg-5 mb-4">
          <img src="/assets/images/thumbs/profile-img.png" alt="" />
        </div>
        <div className="profile-content__item-wrapper">
          <AboutSection />
          <OurVisionSection />
          <OurExpertiseSection />
          <OurCommitmentSection />
          <OurPortfolioSection />
          <GetSupportSection />
        </div>
        <div className="follower-item">
          <div className="flx-between mb-4">
            <h5 className="follower-item__title mb-0">1285 Followers</h5>
            <Link to="/profile" className="text-body fw-500 hover-text-decoration-underline">
              View All Followers
            </Link>
          </div>
          <div className="follower-item__content flx-align">
            {followerImages.map((src, index) => (
              <div key={index} className="follower-item__item">
                <Link to="/all-product" className="link w-100 h-100 d-block">
                  <img src={src} alt="" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileContent;
