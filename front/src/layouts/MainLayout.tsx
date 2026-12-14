import Footer from "@/components/partials/footer/Footer";
import Header from "@/components/partials/header/Header";
import MainContainer from "./MainContainer";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <MainContainer />
      <Footer />
    </div>
  );
}
