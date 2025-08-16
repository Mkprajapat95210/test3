import BlogCard from './BlogCard';
import Pagination from './Pagination';

interface BlogPost {
  image: string;
  tag: string;
  date: string;
  title: string;
  link: string;
}

interface BlogSectionProps {
  posts: BlogPost[];
  currentPage: number;
  totalPages: number;
}

function BlogSection(props: BlogSectionProps) {
  const { posts, currentPage, totalPages } = props;

  return (
    <section className="blog padding-y-120 section-bg position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/pattern-five.png" className="position-absolute end-0 top-0 z-index--1" alt="" />
      <div className="container container-two">
        <div className="row gy-4">
          {posts.map((post, index) => (
            <BlogCard key={index} post={post} />
          ))}
        </div>

        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>
    </section>
  );
}

export default BlogSection;
