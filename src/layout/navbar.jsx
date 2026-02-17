import React from 'react'
import "./navbar.css"
import { Link, NavLink, useLocation } from 'react-router'
import Home from '../pages/home'

function Navbar() {
  const location = useLocation()

  const isSignInPage = location.pathname === '/signIn';
  const isSignUpPage = location.pathname === '/signUp';

  return (
    <>
    <header>
      <div className="heading">
        <div className="container">



       

<div className="mobile-view">
            <div className="left-section">
              <input type="checkbox" id="menu-toggle" className="menu-toggle" />
              <label htmlFor="menu-toggle" className="burger-icon">
                <img src="../src/img/Group 28.png" alt="menu" className="icon-img" />
              </label>
              
              <div className="logo-wrapper">
                <img src="../src/img/84e8496f688e5ba605cfc68cc1fc8fe768d2eb69.png" alt="logo" className="logo-img" />
              </div>
            </div>

            <div className="right-section">
              <img src="../src/img/iconamoon_profile-thin.png" alt="user" className="user-icon" />
            </div>
          </div>







          <div className="desktop-view">
          <div className='nav-logo'>
            <img className='logo-img' src="../src/img/84e8496f688e5ba605cfc68cc1fc8fe768d2eb69.png" alt="logo" />
          </div>
          <div className='nav-menu'>
            <NavLink to={"/"} className='nav-pages'>Ana səhifə</NavLink>
            <NavLink to={"/about"} className='nav-pages'>Haqqımızda</NavLink>
            <NavLink to={"/contact"} className='nav-pages'>Əlaqə</NavLink>
          </div>


        <div className='nav-btns'>
            <button className={`enter-btn ${isSignInPage ? 'hidden-btn' : ''}`}>
              
              <i class="fa-solid fa-arrow-right-to-bracket enter-icon"></i>
              <NavLink to={"/signIn"} className='enter-txt'>Daxil ol</NavLink>
             
            </button>

            <button className={`enter-btn-2 ${isSignUpPage ? 'hidden-btn' : ''}`}>
              <NavLink to={"/signUp"} className='enter-txt'>Qeydiyyat</NavLink>
              
            </button>
        </div>
</div>

        </div>
      </div>
    </header>
    </>
  )
}

export default Navbar












