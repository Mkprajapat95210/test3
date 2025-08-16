import MobileMenu from '../components/MobileMenu';
import DashboardLayout from '../components/DashboardLayout';
import FollowItem from '../components/FollowItem';

interface FollowingPageProps {}

function FollowingPage(props: FollowingPageProps) {
  const followItemsData = [
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    },
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    },
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    },
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    },
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    },
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    },
    {
      authorName: "Oviousdev",
      avatarSrc: "/assets/images/thumbs/author-details-img.png",
      badgeSrcs: [
        "/assets/images/thumbs/badge1.png",
        "/assets/images/thumbs/badge2.png",
        "/assets/images/thumbs/badge3.png",
        "/assets/images/thumbs/badge4.png",
        "/assets/images/thumbs/badge5.png",
        "/assets/images/thumbs/badge6.png",
        "/assets/images/thumbs/badge7.png",
        "/assets/images/thumbs/badge8.png"
      ],
      itemsCount: 77,
      followersCount: 100,
      memberSince: "September 2018",
      freelanceAvailable: true,
      salesCount: 15830,
      ratingsCount: 116
    }
  ];

  return (
    <>
      <MobileMenu />

      <DashboardLayout>
        <div className="card common-card">
          <div className="card-body">
            <div className="follow-wrapper">
              {followItemsData.map((item, index) => (
                <FollowItem
                  key={index}
                  authorName={item.authorName}
                  avatarSrc={item.avatarSrc}
                  badgeSrcs={item.badgeSrcs}
                  itemsCount={item.itemsCount}
                  followersCount={item.followersCount}
                  memberSince={item.memberSince}
                  freelanceAvailable={item.freelanceAvailable}
                  salesCount={item.salesCount}
                  ratingsCount={item.ratingsCount}
                />
              ))}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}

export default FollowingPage;
