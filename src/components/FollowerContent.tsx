import FollowItem from './FollowItem';

interface FollowerContentProps {}

function FollowerContent(props: FollowerContentProps) {
  const commonBadgeImages = Array.from({ length: 8 }).map((_, i) => ({
    src: `/assets/images/thumbs/badge${i + 1}.png`,
    title: 'Badge Info',
  }));

  return (
    <div className="card common-card">
      <div className="card-body">
        <div className="follow-wrapper">
          {Array.from({ length: 7 }).map((_, index) => (
            <FollowItem
              key={index}
              authorName="Oviousdev"
              authorThumb="/assets/images/thumbs/author-details-img.png"
              itemsCount={77}
              followersCount={100}
              memberSince="September 2018"
              availableForFreelance={true}
              sales={15830}
              ratings={116}
              badgeImages={commonBadgeImages}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FollowerContent;
