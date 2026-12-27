import { Header } from '@/components/partials/Header';
import { MainContainer } from './MainContainer';
import { Footer } from '@/components/partials/Footer';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <MainContainer />
      <Footer />
    </div>
  );
}
