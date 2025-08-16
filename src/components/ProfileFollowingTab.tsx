import ProfileSidebar from './ProfileSidebar';
import FollowItem from './FollowItem';

interface ProfileFollowingTabProps {}

const commonBadgeImages = Array(8).fill(null).map((_, i) => `/assets/images/thumbs/badge${i + 1}.png`);

const followingData = [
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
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
    buttonText: 'Unfollow' as 'Follow' | 'Unfollow',
  },
];

const ProfileFollowingTab: React.FC<ProfileFollowingTabProps> = () => {
  return (
    <div className="tab-pane fade" id="pills-Followingg" role="tabpanel" aria-labelledby="pills-Followingg-tab" tabIndex={0}>
      <div className="profile-wrapper">
        <div className="profile-content">
          <div className="follow-wrapper">
            {followingData.map((data, index) => (
              <FollowItem key={index} {...data} />
            ))}
          </div>
        </div>
        <ProfileSidebar />
      </div>
    </div>
  );
};

export default ProfileFollowingTab;
