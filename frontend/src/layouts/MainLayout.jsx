import { Outlet } from 'react-router-dom';
import FloatingZalo from '../components/ui/FloatingZalo';
import SkipLink from '../components/ui/SkipLink';
import Toast from '../components/ui/Toast';
import { useAppContext } from '../context/AppContext';
import Footer from './Footer';
import Header from './Header';

export default function MainLayout() {
  const { toast, hideToast } = useAppContext();

  return (
    <>
      <SkipLink />
      <Header />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>

      <Footer />
      <FloatingZalo />
      <Toast
        isVisible={toast.isVisible}
        title={toast.title}
        message={toast.message}
        onClose={hideToast}
      />
    </>
  );
}
