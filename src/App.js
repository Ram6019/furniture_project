import logo from './logo.svg';
import './App.css';

import Dashpoard from './components/dashpoard';
import Fur from './components/dashpoard/fur';
import Cart from './components/dashpoard/cart';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './components/dashpoard/header';
import Footer from './components/dashpoard/footer';
import Check from './components/dashpoard/check';
import Thank from './components/dashpoard/thank';


function App() {
  return (
    <>

  <BrowserRouter>
      <Header />
      <Routes>

        <Route path="/" element={<Dashpoard />}/>
        <Route path="/shop" element={<Fur />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/check" element={<Check />}/>
        <Route path="/thank" element={<Thank />}/>
      </Routes>
      <Footer />
    </BrowserRouter>
    </>
  );
}

export default App;
