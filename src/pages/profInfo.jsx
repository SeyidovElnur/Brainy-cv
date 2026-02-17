import React from 'react'
import "./profInfo.css"
import ProfInfoAva from '../components/profInfoAva'

function ProfInfo() {
  return (
    <>
    <div className="profInfo-page">
        <div className="profInfo-container">


            
        <div className="profInfo-move-txt">
            <h2>Şəxsi məlumatlar</h2>
            <p>Zəhmət olmasa aşağıdakı məlumatları düzgün qeyd edin</p>
        </div>
        <div className="profInfo-move-img">
            <img src="../src/img/Group 363.svg" alt=""/>
        </div>



        <ProfInfoAva/>


      <div className='profInfo-btn'>
        <button className='next-btn'>Növbəti</button>
      </div>




    </div>
    </div>
    </>
  )
}

export default ProfInfo
