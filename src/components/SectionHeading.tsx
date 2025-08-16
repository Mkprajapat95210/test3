interface SectionHeadingProps {
  title: string;
  alignLeft?: boolean;
  hasFlex?: boolean;
  desc?: string;
  children?: React.ReactNode;
}

function SectionHeading({ title, alignLeft, hasFlex, desc, children }: SectionHeadingProps) {
  const className = `section-heading ${alignLeft ? 'style-left' : ''} ${hasFlex ? 'style-flex' : ''}`;

  return (
    <div className={className}>
      <div className="section-heading__inner">
        <h3 className="section-heading__title">{title}</h3>
      </div>
      {desc && <p className="section-heading__desc">{desc}</p>}
      {children}
    </div>
  );
}

export default SectionHeading;
