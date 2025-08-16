interface BrandSectionProps {
  brands: { src: string; alt: string; darkSrc?: string }[];
}

function BrandSection(props: BrandSectionProps) {
  const { brands } = props;

  return (
    <div className="brand ">
      <div className="container container">
        <div className="brand-slider">
          {brands.map((brand, index) => (
            <div key={index} className="brand-item d-flex align-items-center justify-content-center">
              <img src={brand.src} alt={brand.alt} className="white-version" />
              {brand.darkSrc && <img src={brand.darkSrc} alt={brand.alt} className="dark-version" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BrandSection;
