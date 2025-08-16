import ProductRejectItem from './ProductRejectItem';

interface ProfileHiddenItemTabProps {}

const commonReasons = [
  {
    title: '01.Responsive Issues: ',
    desc: 'Your files either inaccurately represented as responsive or have responsive layout iusser issues.please take a moment to make sure that your design layout looks correct at different breakpoints and that all text is scaled appropriately for smaller decices.',
  },
  {
    title: '02.Typograpgy Hierarchy: ',
    desc: 'As my understanding, there are two parts of hierarchy — Visual and Logic. For visual hierarchy, I usually use font matching, shapes or color to enhance it. And for logic hierarchy, I often start from the spacing control, especially poetic space art. Simply, we need to enhance the important content and tell the visitors which you should focus on',
  },
  {
    title: '03. Placeholder Imagtes: ',
    desc: 'Please delete the images form the main and replace them with placeholders. so that so that client can just placeholder files.',
  },
  {
    title: '04.Loding Time: ',
    desc: 'Reduce web loading time, some times take more time for loading for open your URL. so fixed loading time.',
  },
];

const HiddenItemsData = [
  {
    reviewerImage: '/assets/images/thumbs/client3.png',
    reviewerName: 'John Doe',
    reviewerDesignation: 'Reviewer',
    productImage: '/assets/images/thumbs/rejected1.png',
    productName: 'Soft - reject CityScape HTML Template',
    date: '12 March 2024 at 09:21am',
    reasons: commonReasons,
  },
  {
    reviewerImage: '/assets/images/thumbs/client3.png',
    reviewerName: 'John William',
    reviewerDesignation: 'Reviewer',
    productImage: '/assets/images/thumbs/rejected1.png',
    productName: 'Soft - reject FixTurbo HTML Template',
    date: '10 March 2024 at 10:35am',
    reasons: commonReasons,
  },
];

const ProfileHiddenItemTab: React.FC<ProfileHiddenItemTabProps> = () => {
  return (
    <div className="tab-pane fade" id="pills-hiddenItem" role="tabpanel" aria-labelledby="pills-hiddenItem-tab" tabIndex={0}>
      <div className="row justify-content-center">
        <div className="col-xxl-8 col-xl-10">
          <div className="product-reject__wrapper">
            {HiddenItemsData.map((item, index) => (
              <ProductRejectItem key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHiddenItemTab;
