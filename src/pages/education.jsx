import React from 'react'
import"./education.css"
import EduInput from '../components/eduInput'

function Education() {
  return (
    <>
    <div className="education-page">
        <div className="education-container">


        <div className="education-move-txt">
            <h2>Təhsil</h2>
            <p>Bitirdiyiniz hər hansı kollec,universitet ,peşə proqramları və ya təlim kursları haqqında məlumatları əlavə edin. Bitirməmiş olsanız belə, onları sadalamaq vacibdir.</p>
        </div>
        <div className="education-move-img">
            <img src="../src/img/Group 363 (1).svg" alt=""/>
        </div>







        <EduInput/>




    <div className="edu-btns">
        <button className='back-btn'>Geri</button>
        <button className='next-btn'>Növbəti</button>
    </div>






        </div>
    </div>
    </>
  )
}

export default Education
