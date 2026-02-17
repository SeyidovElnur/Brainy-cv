import React from 'react'
import "./personalData.css"

function PersonalData() {
  return (
    <>
    <div className="pers-data-page">
        <div className="pers-data-container">


        <div className="pers-data-txt">
            <h2>Şəxsi məlumatlar</h2>
        </div>

        <div className="pers-data-info">
            <div className="pers-data-img">
            <img src="../src/img/Frame 162964.svg" alt="" className='user-data-img'/>
            <p>Şəkil Yükləyin</p>
        </div>

        <div className="pers-inputs-change">
            <div className="pers-info-change">
            <div className="pers-group">
      <label>Ad</label>
      <input type="text" placeholder="" />
    </div>

<div className="pers-group">
      <label>Elaqe nomresi</label>
      <input type="tel" placeholder="" />
    </div>
        </div>

    
<div className="pers-info-change">
            <div className="pers-group">
      <label>Soyad</label>
      <input type="text" placeholder="" />
    </div>

<div className="pers-group">
      <label>E-mail</label>
      <input type="e-mail" placeholder="" />
    </div>
        </div>
        </div>
        </div>




<div className="pers-data-txt">
            <h2>Tehsil</h2>
        </div>


<div className="data-str str-radius-row">
        <div className='data-txt'>
          <h3>Qeyd edin</h3>
          </div>

      <div className="data-img">
        <img src="../src/img/Frame 162926.png" alt="" />
      </div>
        </div>

    <div className="add-edu">
      <p>+ Tehsil elave edin</p>
    </div>

<div className="pers-data-txt">
            <h2>İş təcrübəsi</h2>
        </div>



        <div className="data-str str-radius-row">
        <div className='data-txt'>
          <h3>Qeyd edin</h3>
          </div>

      <div className="data-img">
        <img src="../src/img/Frame 162926.png" alt="" />
      </div>
        </div>

    <div className="add-edu">
      <p>+ İş təcrübəsi əlavə edin</p>
    </div>





<div className="pers-data-txt">
            <h2>Dil bilikleri</h2>
        </div>




<div className="language-row">
            <div className="lan-checkbox-group">
              <input type="checkbox" id="lang-az"/>
              <label htmlFor="lang-az">Azərbaycan dili</label>
            </div>
            <div className="language-select-group">
              {/* <label>Səviyyəni seçin</label> */}
              <select name="level-az">
                
      // Пока чекбокс пустой — показываем только это:
      <option value="">Səviyyəni seçin</option>
   
      // Как только выбрали чекбокс — показываем реальные уровни:
      <>
        <option value="main">Ana dili</option>
        <option value="A1">A1</option>
        <option value="A2">A2</option>
        <option value="B1">B1</option>
        <option value="B2">B2</option>
        <option value="C1">C1</option>
        <option value="C2">C2</option>
      </>
    
              </select>
            </div>
          </div>

<div className="add-edu">
      <p> + Dil bilikleri elave edin</p>
    </div>


<div className="data-btns">
        <button className='back-btn'>Sil</button>
        <button className='next-btn'>Saxla</button>
    </div>

        </div>
        </div>
    </>
  )
}

export default PersonalData
