import BlogDetailsTop from './BlogDetailsTop';
import BlogDetailsContent from './BlogDetailsContent';

function BlogDetailsSection() {
  return (
    <section className="blog-details padding-y-120 position-relative overflow-hidden">
      <div className="container container-two">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <BlogDetailsTop
              authorName="Michel Smith"
              date="25 Jan 2024"
              title="How to hire a right business executive for your company"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus sodales gravida turpis maassa odio faucibus accumsan."
            />
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <BlogDetailsContent />
          </div>
        </div>
      </div>
    </section>
  );
}
export default BlogDetailsSection;