import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Banner from "./Components/Navbar/Banner";
import Bids from "./Components/Bids/Bids";
import Footer from "./Components/Footer/Footer";
import { useState } from "react";

function App() {
  const [favorites, setFavorites] = useState([]);

  const handleItemFav = (item) => {
    setFavorites(favorites.some(fav => fav.id === item.id)
      ? favorites.filter(fav => fav.id !== item.id)
      : [...favorites, item]
    );
  };

  return (
    <>
      <Navbar />
      <Banner />
      <Bids favorites={favorites} handleItemFav={handleItemFav} />
      <Footer />
    </>
  );
}

export default App;
