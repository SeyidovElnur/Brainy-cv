import React from 'react'
import "./skills.css"
import { useState } from 'react';

function Skills() {


  const [isTooltipVisible, setIsTooltipVisible] = useState(false);

  const toggleTooltip = () => {
    setIsTooltipVisible(!isTooltipVisible);
  };



  return (
    <>
      <div className="education-page">
        <div className="education-container">


          <div className="education-move-txt">
            <div className="skills-header-row">
              <div className="left-title">
                <h2>Bilik və Bacarıqlar</h2>
                <p>İş tələblərinə uyğun olan bacarıqları seçin. İşəgötürənlərə gördüyünüz işdən əmin olduğunuzu göstərin!</p>
              </div>

              <div className="right-info">
                <div className='info-icon-wrapper' onClick={toggleTooltip}>
                  <img src="../src/img/Group 319.svg" alt="info" className='info-icon' />
                  <span>Məsləhət</span>
                </div>
                {/* Здесь потом можно будет добавить выпадающее окно (белый квадрат с текстом) */}
                {isTooltipVisible && (
                  <div className="info-tooltip">
                    <p>
                      ATS skanlarını keçmək üçün bacarıqları iş təsvirinə uyğunlaşdırın.
                      Bir sıra sərt bacarıqları və yumşaq bacarıqları nümayiş etdirin.
                      Ən yaxşı bacardığınız bacarıqlara üstünlük verin.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>



          <div className="skills-move-img">
            <img src="../src/img/Group 363 (2).svg" alt="" />
          </div>





          <div className="skills-search">
            <div className="search-group">
              <div className="input-wrapper">
                <input type="text" placeholder="Skill Search" />
                <img src="../src/img/material-symbols_search.svg" alt="search" className="search-icon-right" />
              </div>
            </div>




              <div className="skills-input">
                <div className="skills-about">
                  <label>Əlavə qeydlərinizi daxil edin</label>
                <input type="text" placeholder="" />
              </div>
              </div>



          </div>



        </div>
      </div>
    </>
  )
}

export default Skills
