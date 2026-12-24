
import Navbar from './navbar/Navbar';
import { Toaster } from 'react-hot-toast';
import FooterPage from './sections-home-body/FooterPage';
import AcceptedPaymentMethods from './sections-home-body/AcceptedPaymentMethods';
import TitleOfHome from './home-body-sections/title/TitleOfHome';

interface ILayoutProps {
  children: React.ReactNode;
}

export default function PersonalLayout({ children }: ILayoutProps) {
  
  return (

    <div>
      {/* Fixed Header: */}
      <div className="fixed top-0 left-0 w-full z-40">
        <TitleOfHome />
      </div>
      <div className="fixed top-14 left-0 w-full z-40 bg-white">
        <Navbar />
      </div>

      <Toaster position="top-right" />

      {/* Main Content: */}
      <main className="flex-grow mt-56 sm:mt-56 md:mt-60 lg:mt-48 xl:mt-48">
        {children}
      </main>

      {/* Footer Section: */}
      <div>
        <AcceptedPaymentMethods />
        <FooterPage />
      </div>
    </div>
    
  );
}
