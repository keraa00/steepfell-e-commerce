import "./App.css";
import Collection from "./components/Collection";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Last from "./components/Last";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Collection />
      <Gallery />
      <Products />
      <Last />
    </>
  );
}

export default App;
