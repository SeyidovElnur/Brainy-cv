import React from 'react'
import "./eduInput.css"

function EduInput() {
  return (
    <>
    <div className="eduInput-container">
        <div className="your-education">

        

<div className="education-inputs">

<div className="form-group">
      <label>Təhsil müəssisəsi*</label>
      <input type="text" placeholder="" />
    </div>

<div className="form-group">
      <label>Təhsil dərəcəsi*</label>
      <input type="text" placeholder="" />
    </div>

<div className="form-group">
      <label>İxtisas*</label>
      <input type="text" placeholder="" />
    </div>


<div className="form-group">
      <button>+ Təhsil əlavə edin</button>
    </div>




</div>




<div className="education-inputs">
<div className="form-group">
      <label>Başlama tarixi</label>
      <input type="date" placeholder="" />
    </div>


<div className="form-group">
      <label>Bitmə tarixi</label>
      <input type="date" placeholder="" />
    </div>


</div>



        </div>
    </div>
    </>
  )
}

export default EduInput
