import './App.css';
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Reservation from './pages/Reservation';
import Confirmation from './pages/Confirmation';
import { useLocation } from 'react-router-dom';
import About from './pages/About';
import Contact from './pages/Contact';
import { useEffect, useState } from 'react';


function App() {
  const location = useLocation(); // permet d'accéder au chemin et aux informations de la route actuelle.
  const hideNavAndFooter = location.pathname === '/confirmation';
  const [darkMode,setDarkMode] = useState(false)
  useEffect(()=>{
    const seved = localStorage.getItem("darkMode")
    if(seved === "true"){
      setDarkMode('true')
    }
  },[])
  useEffect(()=>{
    localStorage.setItem("darkMode",darkMode)
  },[darkMode])
  return (
    <>
      <div className={darkMode ? 'app-dark-mode':'app'}>
      {!hideNavAndFooter && <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>}
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/reserver" element={<Reservation/>}/>
        <Route path="/confirmation" element={<Confirmation/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>  
      </Routes>
      {!hideNavAndFooter && <Footer/>}
      </div>
    </>
    
  );
}


export default function RootApp(){
  return(
    <Router>
      <App/>
    </Router>
  )
}