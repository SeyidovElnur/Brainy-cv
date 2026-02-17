import React from 'react'
import "./profInfoAva.css"

function ProfInfoAva() {
  return (
    <>
    <div className="profInfoAva-container">


            <div className="profInfo-add-img">
                <div className="profInfo-add-icon">
                    <div className='avatar-circle'>
                <img src="../src/img/Frame 162964.svg" alt="" className='circle-foto' />
            </div>
            <div className='profInfo-add-txt'>
                <p>Şəklinizi əlavə edin</p>
            <img src="../src/img/Group 317.svg" alt="" className='addInfo-icon'/>
            </div>
                </div>
            
            

            <div className="form-group">
      <label>Yaşadığınız şəhər*</label>
      <select id="gender" name="gender">
        <option value="choose">Seçim edin</option>
  </select>
    </div>
        </div>



        <div className="proInfo-name">
          <div className="profInfo-inputs">
            <div className="form-group">
      <label>Ad*</label>
      <input type="text" placeholder="" />
    </div>


<div className="form-group">
      <label>Cinsiyyət*</label>
      <select id="gender" name="gender">
        <option value="choose">Seçim edin</option>
  <option value="man">Kişi</option>
  <option value="woman">Qadın</option>
  </select>
    </div>


<div className="form-group">
      <label>Yaşadığınız ünvan*</label>
      <input type="text" placeholder="Ünvan daxil edin" />
    </div>


        </div>




        <div className="profInfo-inputs">
            <div className="form-group">
      <label>Soyad*</label>
      <input type="text" placeholder="" />
    </div>



    <div className="form-group">
      <label>Hərbi xidmət</label>
      <input type="text" placeholder="Hərbi xidməti daxil edin" />
    </div>



<div className="form-group">
      <label>Əlaqə nömrəsi*</label>
      <input type="tel" id="phone" placeholder="" />
    </div>







        </div>


<div className="profInfo-inputs">
            <div className="form-group">
      <label>Doğum tarixi*</label>
      <input type="date" placeholder="" />
    </div>



<div className="form-group">
      <label>Vətəndaşlıq*</label>
      <select id="gender" name="gender">
        <option value="choose">Seçim edin</option>
  </select>
    </div>


<div className="form-group">
      <label>Link əlavə edin</label>
      <input type="text" placeholder="" />
    </div>





        </div>
        </div>




        </div>


   




    </>
  )
}

export default ProfInfoAva
