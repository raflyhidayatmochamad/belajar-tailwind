import Home from './pages/Home'
import Menu from './pages/Menu'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import AddressForm from "./pages/AdressForm";
import Myorders from './pages/Myorders'
import Footer from './components/Footer'
import Header from './components/Header'
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <main className='overflow-x-hidden text-textcolor'>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/menu' element={<Menu/>}/> 
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/cart' element={<Cart/>}/>
       <Route path="/address-form" element={<AddressForm />} />
        <Route path='/my-orders' element={<Myorders/>}/>
      </Routes>
      <Footer/>
    </main>
  )
}

export default App