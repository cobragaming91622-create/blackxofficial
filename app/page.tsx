import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="dashboard-bg relative min-h-screen overflow-x-hidden">
      <div className="grid-overlay pointer-events-none fixed inset-0 opacity-40" />
      <div className="relative z-10">
        <Navbar />
        <main>
          <ProductGrid />
        </main>
        <Footer />
      </div>
    </div>
  );
}
