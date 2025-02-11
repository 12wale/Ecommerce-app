import { Fragment } from "react"
import { BrowserRouter, Routes, Route } from "react-router";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import ContactUs from "./pages/contact us/ContactUs";
import Searching from "./pages/searching/Searching";
import Login from "./pages/auth/Login";
import Favouraites from './pages/favouraites/Favouraites' 
import Footer from "./components/footer/Footer";
import Cart from "./pages/cart/Cart";
import Reports from "./pages/reports/Reports";
import SignUp from "./pages/auth/SignUp";
import NoPage from "./pages/no page/NoPage";
import ShowProduct from "./pages/show product/showProduct";
function App() {
  return (
    <Fragment>
      <BrowserRouter>
      <Header />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/reports" element={<Reports/>} />
          <Route path="/contact_us" element={<ContactUs/>}/>
          <Route path="/searching" element={<Searching/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/sign_up" element={<SignUp/>} />
          <Route path="/favours" element={<Favouraites/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/show_product/:id" element={<ShowProduct/>} />
          <Route path="*" element={<NoPage/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </Fragment>
  )
}

export default App
