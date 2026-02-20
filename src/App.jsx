import './App.css'
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login'
import Signup from './pages/signup';
import Products from './pages/Products';

function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home Name={"Lalli"} />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/product' element={<Products />} />
        
        
     </Routes>
    </BrowserRouter>
  )
}

export default App
