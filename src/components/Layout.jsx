import { Outlet, useLocation } from 'react-router-dom';
import { useAnimations } from '../hooks/useAnimations';
import { useCursorEffects } from '../hooks/useCursorEffects';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';

  useAnimations({ enableParallax: isHomePage });
  useCursorEffects({ enabled: isHomePage });
  
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
