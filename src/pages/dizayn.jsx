import React from 'react'
import"./dizayn.css"
import Costom from '../components/costom'
import AllReady from '../components/allReady'

function Dizayn() {
  return (
    <>
    <div className="dizayn-page">
        <div className="dizayn-content">
            <Costom/>

            <img src="../src/img/618 1.svg" alt="" className='ready-cv'/>

           <div className='ready-btns'>

           <AllReady/>




            <div class="button-group">
  <div class="card">
    <img src="../src/img/Mask group (2).svg" alt="" />
     <span class="text">Yüklə</span>
  </div>
  
  <div class="card">
    <img src="../src/img/Mask group (4).svg" alt="" />
     <span class="text">E-mail</span>
  </div>
  
  <div class="card">
    <img src="../src/img/Mask group (3).svg" alt="" />
<span class="text">Çap edin</span>
  </div>
</div>
           </div>



        
    




        </div>
        <div className="edu-btns">
        <button className='back-btn'>Geri</button>
        <button className='next-btn'>Yadda saxla</button>
    </div>
    </div>
    </>
  )
}

export default Dizayn
