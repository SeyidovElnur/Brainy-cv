import React from 'react'
import "./workInput.css"

function WorkInput() {
  return (
    <>
    <div className="work-container">
        <div className="your-exprience">



<div className="work-inputs">


  
<div className="form-group">
      <label>Müəssisənin adı</label>
      <input type="text" placeholder="" />
    </div>


<div className="form-group">
      <label>Vəzifənin növü</label>
      <input type="text" placeholder="" />
    </div>



<div className="form-group">
      <label>Vəzifənin adı</label>
      <input type="text" placeholder="" />
    </div>


<div className="form-group charge">
      <label>Vəzifənin öhdəlikləri</label>
      <input type="text" placeholder="" />
    </div>




<div className="form-group">
      <button>+ İş təcrübəsi əlavə edin</button>
    </div>











    </div>

    






<div className="work-inputs">


  
<div className="form-group">
      <label>Başlama tarixi</label>
      <input type="date" placeholder="" />
    </div>


<div className="form-group">
      <label>Bitmə tarixi</label>
      <input type="date" placeholder="" />
    </div>







<div className="form-group download">
  <label className="upload-container">
    <input type="file" className="hidden-input" />
    <div className="upload-content">
      <img src="../src/img/material-symbols_file-upload.svg" alt="Upload" className="upload-icon" />
      <p className="upload-text">Tövsiyə məktubunuz varsa yükləyin</p>
    </div>
  </label>
</div>






<div className="form-group recomend">
      <label>Tövsiyə edə biləcək şəxsin adı</label>
      <input type="text" placeholder="" />
    </div>



    </div>









        </div>







        





        </div>
    </>
  )
}

export default WorkInput

