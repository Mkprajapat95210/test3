import ProfileSidebar from './ProfileSidebar';
import FollowItem from './FollowItem';

interface ProfileFollowersTabProps {}

const commonBadgeImages = Array(8).fill(null).map((_, i) => `/assets/images/thumbs/badge${i + 1}.png`);

const followerData = [
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
  {
    authorThumb: '/assets/images/thumbs/author-details-img.png',
    authorName: 'Oviousdev',
    badges: commonBadgeImages,
    itemsCount: 77,
    followersCount: 100,
    memberSince: 'September 2018',
    availableForFreelance: true,
    sales: 15830,
    salesRating: 5,
    salesRatingCount: 116,
    buttonText: 'Follow' as 'Follow' | 'Unfollow',
  },
];

const ProfileFollowersTab: React.FC<ProfileFollowersTabProps> = () => {
  return (
    <div className="tab-pane fade" id="pills-followerss" role="tabpanel" aria-labelledby="pills-followerss-tab" tabIndex={0}>
      <div className="profile-wrapper">
        <div className="profile-content">
          <div className="follow-wrapper">
            {followerData.map((data, index) => (
              <FollowItem key={index} {...data} />
            ))}
          </div>
        </div>
        <ProfileSidebar />
      </div>
    </div>
  );
};

export default ProfileFollowersTab;
