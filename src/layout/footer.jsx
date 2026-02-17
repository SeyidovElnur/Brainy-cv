import React from 'react'
import "./footer.css"
import { Link } from 'react-router'

function Footer() {
  return (
    <>
    <footer className='main-footer'>

      

    <div className="footer-container">
      
<div className='foot-line'>
        <div className='line'></div>
      </div>
    <div className="footer-logo">
      <img className='logo-img' src="../src/img/84e8496f688e5ba605cfc68cc1fc8fe768d2eb69.png" alt="logo" />
    </div>








<div className="footer-res-link">
    <div className="mob-res-content">
        {/* <h3 className='footer-res-about'>Haqqımızda</h3> */}
        <ul>
            <li><Link>Ana səhifə</Link></li>
            <li><Link>Haqqımızda</Link></li>
            <li><Link>Xidmətlər</Link></li>
            <li><Link>Blog</Link></li>
            <li><Link>FAQ</Link></li>
        </ul>
    </div>


<div className="mob-res-contact">



        <div><h3 className='footer-res-about'>Əlaqə Məlumat</h3></div>




        <div className='footer-res-phone'>
            <i class="fa-solid fa-phone"></i>
            <p><a href="tel:+994124932312">(406) 555-1111</a></p>
        </div>


        <div className='footer-res-mail'>
            <i class="fa-regular fa-envelope"></i>
            <p className='footer-email'><a href="mailto:Brand@agency.com">Brand@agency.com</a></p>

        </div>



    </div>




</div>










    <div className="footer-link">
      <h3 className='footer-about'>Haqqımızda</h3>
      <ul>
                <li><Link>Missiyamız</Link></li>
                <li><Link>Keyfiyyət və etibarlılıq</Link></li>
                <li><Link>Blog</Link></li>
                <li><Link>FAQ</Link></li>
            </ul>
    </div>

<div className="footer-link">
      <h3 className='footer-about'>Haqqımızda</h3>
      <ul>
                <li><Link>Missiyamız</Link></li>
                <li><Link>Keyfiyyət və etibarlılıq</Link></li>
                <li><Link>FAQ</Link></li>
            </ul>
    </div>


<div className='footer-contact'>




  <div className="footer-link">
      <h3 className='footer-about'>Əlaqə Məlumatları</h3>
      <p className='footer-email'>E-mail : <a href="mailto:support@gmail.com">support@gmail.com</a></p>
            <p>Telefon : <a href="tel:+994124932312">012 493 23 12</a></p>
    </div>



<div class="footer-social">
            <p>Bizi izləyin:</p>
            <div class="social-icons">
                <Link><i class="fab fa-linkedin-in"></i></Link>
                <Link><i class="fa-brands fa-x-twitter"></i></Link>
                <Link><i class="fab fa-instagram"></i></Link>
            </div>
        </div>
</div>





    </div>



<div class="footer-copyright">
        <p>© 2025 It Brains Acedemy. Bütün huquqlar qorunur.</p>
    </div>

    </footer>
    </>
  )
}

export default Footer
