import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Male from "./Pages/Male";
import Female from "./Pages/Female";
import Contact from "./Pages/Contac";

function App() {
  return (
    <>
    <BrowserRouter>

      <Header />

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />}>

          <Route path="male" element={<Male />} />

          <Route path="female" element={<Female />} />

        </Route>

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </BrowserRouter>

    </>
  );
}

export default App;