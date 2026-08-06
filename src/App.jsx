import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Forgot_Password from "./pages/Forgot_Password";
import Categories from "./pages/Categories";
import Contact from "./pages/Contact";
import TrackOrder from "./pages/TrackOrder";
import Cart from "./pages/Cart";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/products" element={<Products/>} />
      <Route path="/forgot-password" element={<Forgot_Password/>} />
      <Route path="/categories" element={<Categories/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/track-order" element={<TrackOrder/>} />
      <Route path="/cart" element={<Cart/>} />
    </Routes>
  );
}

export default App;