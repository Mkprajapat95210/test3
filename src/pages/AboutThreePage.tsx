import NotFoundContent from '../components/NotFoundContent';
import FooterAttribution from '../components/FooterAttribution';

interface NotFoundPageProps {}

const NotFoundPage: React.FC<NotFoundPageProps> = () => {
  return (
    <div style={{ color: '#444', margin: 0, font: 'normal 14px/20px Arial, Helvetica, sans-serif', height: '100%', backgroundColor: '#fff' }}>
      <div style={{ height: 'auto', minHeight: '100%' }}>
        <NotFoundContent />
      </div>
      <FooterAttribution />
    </div>
  );
};

export default NotFoundPage;
