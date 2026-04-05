import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Loading from "./components/Loading";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time or wait for page to fully load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Shows loading screen for 2 seconds

    // Alternatively, you can wait for page to fully load:
    // window.addEventListener('load', () => setIsLoading(false))

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      {isLoading && <Loading />}
      <Navbar />
      <main>
        <Home />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
