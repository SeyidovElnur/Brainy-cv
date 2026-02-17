
import React from 'react'
import "./work.css"
import WorkInput from '../components/workInput'
import { useState } from 'react';

function Work() {






const [selectedLanguages, setSelectedLanguages] = useState({
    az: false,
    en: false,
    ru: false
  });

  // Функция для переключения чекбокса
  const handleCheckboxChange = (lang) => {
    setSelectedLanguages(prev => ({
      ...prev,
      [lang]: !prev[lang]
    }));
  };










  return (
    <div className="work-page">
      <div className="work-container">
        
        <div className="work-move-txt">
          <h2>İş təcrübəsi</h2>
          <p>Sonuncu işlədiyiniz yerden əvvələ dogru qeyd edin</p>
        </div>

        <div className="work-move-img">
          <img src="../src/img/Group 364.svg" alt="Work experience illustration" />
        </div>

        <div className="work-experience-checkbox">
          <input type="checkbox" id="no-experience" />
          <label htmlFor="no-experience">İş təcrübəm yoxdur</label>
        </div>

        <WorkInput />

        <div className="work-move-txt">
          <h2>Dil bilikləri</h2>
        </div>

        
        <div className="language-section">
          
          {/* Азербайджанский */}
          <div className="language-row">
            <div className="lan-checkbox-group">
              <input type="checkbox" id="lang-az" checked={selectedLanguages.az}
                onChange={() => handleCheckboxChange('az')}/>
              <label htmlFor="lang-az">Azərbaycan dili</label>
            </div>
            <div className="language-select-group">
              {/* <label>Səviyyəni seçin</label> */}
              <select name="level-az" disabled={!selectedLanguages.az} value={selectedLanguages.az ? undefined : ""}>
                {!selectedLanguages.az ? (
      // Пока чекбокс пустой — показываем только это:
      <option value="">Səviyyəni seçin</option>
    ) : (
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
    )}
              </select>
            </div>
          </div>

          {/* Английский */}
          <div className="language-row">
            <div className="lan-checkbox-group">
              <input type="checkbox" id="lang-en" checked={selectedLanguages.en}
                onChange={() => handleCheckboxChange('en')}/>
              <label htmlFor="lang-en">İngilis dili</label>
            </div>
            <div className="language-select-group">
              {/* <label>Səviyyəni seçin</label> */}
              <select name="level-en" disabled={!selectedLanguages.en} value={selectedLanguages.en ? undefined : ""}>
                {!selectedLanguages.en ? (
      // Пока чекбокс пустой — показываем только это:
      <option value="">Səviyyəni seçin</option>
    ) : (
      // Как только выбрали чекбокс — показываем реальные уровни:
      <>
        
        <option value="A1">A1</option>
        <option value="A2">A2</option>
        <option value="B1">B1</option>
        <option value="B2">B2</option>
        <option value="C1">C1</option>
        <option value="C2">C2</option>
      </>
    )}
              </select>
            </div>
          </div>

          {/* Русский */}
          <div className="language-row">
            <div className="lan-checkbox-group">
              <input type="checkbox" id="lang-ru" checked={selectedLanguages.ru}
                onChange={() => handleCheckboxChange('ru')}/>
              <label htmlFor="lang-ru" >Rus dili</label>
            </div>
            <div className="language-select-group">
              {/* <label>Səviyyəni seçin</label> */}
              <select name="level-ru" disabled={!selectedLanguages.ru} value={selectedLanguages.ru ? undefined : ""}>
                {!selectedLanguages.ru ? (
      // Пока чекбокс пустой — показываем только это:
      <option value="">Səviyyəni seçin</option>
    ) : (
      // Как только выбрали чекбокс — показываем реальные уровни:
      <>
        
        <option value="A1">A1</option>
        <option value="A2">A2</option>
        <option value="B1">B1</option>
        <option value="B2">B2</option>
        <option value="C1">C1</option>
        <option value="C2">C2</option>
      </>
    )}
              </select>
            </div>
          </div>

        </div>



        


<div className="lan-btn">
    <div className="add-lan">
      <p>+ Dil  əlavə edin</p>
    </div>
</div>



<div className="lan-next-btn">
    <div className="edu-btns">
        <button className='back-btn'>Geri</button>
        <button className='next-btn'>Növbəti</button>
    </div>
</div>







      </div>
    </div>
  )
}

export default Work