interface BlogDetailsTopProps {
  authorName: string;
  date: string;
  title: string;
  description: string;
}

function BlogDetailsTop(props: BlogDetailsTopProps) {
  return (
    <div className="blog-details-top mb-64">
      <div className="blog-details-top__info flx-align gap-3 mb-4">
        <div className="blog-details-top__thumb flx-align gap-2">
          <img src="/assets/images/thumbs/blog-details-user.png" alt="" />
          <span className="text-heading fw-500">{props.authorName}</span>
        </div>
        <span className="blog-details-top__date flx-align gap-2">
          <img src="/assets/images/icons/clock.svg" alt="" />
          {props.date}
        </span>
      </div>
      <h2 className="blog-details-top__title mb-4 text-capitalize">{props.title}</h2>
      <p className="blog-details-top__desc">{props.description}</p>
    </div>
  );
}
export default BlogDetailsTop;