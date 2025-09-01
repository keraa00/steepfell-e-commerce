import "./App.css";
import Collection from "./components/Collection";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Last from "./components/Last";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Collection />
      <Gallery />
      <Products />
      <Last />
      <Footer />
    </>
  );
}

export default App;
