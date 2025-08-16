interface DashboardSearchInputProps {
}

function DashboardSearchInput(props: DashboardSearchInputProps) {
  return (
    <form action="#" className="search-input d-sm-block d-none">
      <span className="icon">
        <img src="/assets/images/icons/search-dark.svg" alt="" className="white-version" />
        <img src="/assets/images/icons/search-dark-white.svg" alt="" className="dark-version" />
      </span>
      <input type="text" className="common-input common-input--md common-input--bg pill w-100" placeholder="Search here..." />
    </form>
  );
}

export default DashboardSearchInput;