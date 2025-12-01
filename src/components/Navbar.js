import {Link,NavLink} from 'react-router-dom';
//import {useEffect,useState} from 'react';
import './Navbar.css'

export default function Navbar({darkMode,setDarkMode}){
    // const location = useLocation()
    // const isActive = (path) => location.pathname === path;
    return(
    <nav className={`navbar navbar-expand-lg px-3 ${darkMode ?"bg-dark navbar-dark":"bg-primary navbar-light"}`}>
        <Link className='navbar-brand d-flex align-items-center' to='/'>
            <img src='/images/image3.jpg' alt='logo' width='40' height='40' className='rounded-circle me-2'/>
            <h5 className='mb-0 align-self-center'>Saveurs du Monde</h5>
        </Link>

        <button className='navbar-toggler' type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
            <span className='navbar-toggler-icon'></span>
        </button>

        <div className='collapse navbar-collapse' id="navbarNav">
            <ul className='navbar-nav ms-auto list-unstyled d-flex align-items-center'>
                <li className='nav-item me-2'>
                    <NavLink to='/'className='nav-Link fw-semibold fs-5 text-uppercase' id='L1'>Accueil</NavLink>
                </li>
                <li className='nav-item me-2'>
                    <NavLink to='/reserver' className="nav-link fw-semibold fs-5 text-uppercase" id='L2'>Réserver</NavLink>
                </li>
                <li className='nav-item me-2'>
                    <NavLink to='/about' className='nav-Link fw-semibold fs-5 text-uppercase' id='L3'>A propos</NavLink>
                </li>
                <li className='nav-item me-2'>
                    <NavLink to='/contact' className='nav-Link fw-semibold fs-5 text-uppercase' id='L4'>Contact</NavLink>
                </li>
                {/* <li className='nav-item'>
                    <button className='btn btn-outline-light btn-sm ms-3' onClick={changerLangue}>{lang}</button>
                </li> */}
            </ul>
            <div className='ms-auto'>
                <button className='btn btn-sm btn-success p-2' onClick={()=>setDarkMode(prev=>!prev)}>
                    {darkMode ? "☀ Mode Clair":"🌙 Mode Sombre"}
                </button>
            </div>
        </div>

    </nav>
    )
}