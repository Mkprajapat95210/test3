import { Link } from 'react-router-dom';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

function Pagination(props: PaginationProps) {
  const { currentPage, totalPages } = props;
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Page navigation example">
      <ul className="pagination common-pagination">
        {pageNumbers.map((number) => (
          <li key={number} className={`page-item ${number === currentPage ? 'active' : ''}`}>
            <Link className="page-link" to={`#`}>{number}</Link>
          </li>
        ))}
        <li className="page-item">
          <Link className="page-link flx-align gap-2 flex-nowrap" to="#">Next
            <span className="icon line-height-1 font-20"><i className="las la-arrow-right"></i></span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
