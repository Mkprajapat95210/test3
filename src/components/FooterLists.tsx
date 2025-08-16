import { Link } from 'react-router-dom';

interface FooterListsProps {
  items: { text: string; to: string }[];
}

function FooterLists({ items }: FooterListsProps) {
  return (
    <ul className="footer-lists">
      {items.map((item, index) => (
        <li key={index} className="footer-lists__item"><Link to={item.to} className="footer-lists__link">{item.text}</Link></li>
      ))}
    </ul>
  );
}

export default FooterLists;
