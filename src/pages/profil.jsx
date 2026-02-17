import React from 'react'
import "./profil.css"
import Footer from '../layout/footer'

function Profil() {
  return (
    <div className="profil-page"> 
      <div className="profil-content">
        
        <div className="hi-user-section">
          <div className='hi-user-txt'>
            <h2>Salam, Leyla</h2>
          <img src="../src/img/waving-hand 1.png" alt="hi-user" className='hi-img'/>
          </div>
          <button className="create-cv-btn">Yeni cv yarat</button>
        </div>

        
        <div className="cv-list-container">
           <h3>Menim cv-ler</h3>
           


            <div className="cv-list-cards">
              <div className="cv-list-card">

            <div className="cv-list-str">
            <div className="cv-list-head">
                <h4>UI/ UX designer tecrubeci</h4>
                <p>Sablon : rengli </p>
                <p>Duzeldiyi tarix : 11.05.2025</p>
            </div>

            <div className="cv-list-btn">
                <div className="cv-redac-btn">
                    <img src="../src/img/ix_pen-filled.svg" alt="" className='redac-icon'/>
                <p>Redakte et</p>
                </div>

                <div className="cv-redac-btn-2">
                    <img src="../src/img/material-symbols_download.svg" alt="" className='redac-icon'/>
                <p>Yukle</p>
                </div>



            </div>





            </div>


            

            </div>

<div className="cv-list-card">

            <div className="cv-list-str">
            <div className="cv-list-head">
                <h4>UI/ UX designer tecrubeci</h4>
                <p>Sablon : rengli </p>
                <p>Duzeldiyi tarix : 11.05.2025</p>
            </div>

            <div className="cv-list-btn">
                <div className="cv-redac-btn">
                    <img src="../src/img/ix_pen-filled.svg" alt="" className='redac-icon'/>
                <p>Redakte et</p>
                </div>

                <div className="cv-redac-btn-2">
                    <img src="../src/img/material-symbols_download.svg" alt="" className='redac-icon'/>
                <p>Yukle</p>
                </div>



            </div>





            </div>


            

            </div>

<div className="cv-list-card">

            <div className="cv-list-str">
            <div className="cv-list-head">
                <h4>UI/ UX designer tecrubeci</h4>
                <p>Sablon : rengli </p>
                <p>Duzeldiyi tarix : 11.05.2025</p>
            </div>

            <div className="cv-list-btn">
                <div className="cv-redac-btn">
                    <img src="../src/img/ix_pen-filled.svg" alt="" className='redac-icon'/>
                <p>Redakte et</p>
                </div>

                <div className="cv-redac-btn-2">
                    <img src="../src/img/material-symbols_download.svg" alt="" className='redac-icon'/>
                <p>Yukle</p>
                </div>



            </div>


            </div>


            </div>
            </div>


        </div>


      </div>

    </div>
  )
}

export default Profil