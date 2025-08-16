import Pagination from './Pagination';

interface StatementTableProps {
  data: Array<{ date: string; orderId: string; type: string; price: string; }>;
}

function StatementTable(props: StatementTableProps) {
  return (
    <div className="card common-card border border-gray-five">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table text-body mt--24">
            <thead>
              <tr>
                <th>Date</th>
                <th>Order ID</th>
                <th>Type</th>
                <th>Price</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {props.data.map((row, index) => (
                <tr key={index}>
                  <td data-label="Date">{row.date}</td>
                  <td data-label="Order ID">{row.orderId}</td>
                  <td data-label="Type"> {row.type}</td>
                  <td data-label="Price"> {row.price}</td>
                  <td data-label="Details">
                    <a href="#" className="btn btn-main"><i className="far fa-eye"></i></a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flx-between gap-2">
            <div className="paginate-content flx-align flex-nowrap gap-3">
              <select className="select common-input py-2 px-3 w-auto">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
              <span className="paginate-content__text fs-14">Showing 1 - 10 of 100</span>
            </div>
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatementTable;