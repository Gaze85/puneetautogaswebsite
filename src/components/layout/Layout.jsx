import TopUtilityBar from './TopUtilityBar';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingSocialDock from './FloatingSocialDock';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <TopUtilityBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingSocialDock />
    </div>
  );
}
