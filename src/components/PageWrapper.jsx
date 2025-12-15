import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const PageWrapper = ({ children }) => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // При смене маршрута сначала ставим "загрузка"
    setLoading(true);

    // Ждём хотя бы 1 секунду, даже если контент загружен быстро
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div className="page-wrapper">
      {loading ? (
        <div className="fake-loader">
          <div className="spinner" />
        </div>
      ) : (
        ''
      )}
    </div>
  );
};

export default PageWrapper;
