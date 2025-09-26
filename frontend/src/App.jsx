  import { Routes, Route } from "react-router-dom";
  import Header from "./components/Header";
  import Footer from "./components/Footer";
  import Home from "./pages/Home";
  import Carrito from "./pages/Carrito";
  import NotFound from "./pages/NotFound";

  function App() {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/categoria/:nombre" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    );
  }

  export default App;
