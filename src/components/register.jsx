// import React from 'react'
// import "./register.css"
// import { NavLink } from 'react-router'

// function Register() {
//   return (
//     <>
//    <div className="register-container"> 
//         <div className="reg-head-txt">
//             <h2 className="heading-register">Hesaba daxil olun</h2>
//         <p>Hesaba daxil olmaq  üçün aşağıdakı xanaları doldurun.</p>
//         </div>
//         <form className="sign-form">
            

// <div className='reg-holders'>
    
//         <label> <input
//               className="register-input"
//               type="email"
//               placeholder="E-mail"
//               id="email"   
//             />
//           </label>

// <label> 
//   <div className="input-container">
//     <input
//               className="register-input"
//               type="password"
//               placeholder="Şifrəni yaz "
              
//               id="password"   
//             />
//             <img src="../src/img/ph_eye.svg" alt="show password" title="Показать пароль" />
//   </div>

//             <div className="under-pass">
//                 <div className='checkbox'>
//             <input type="checkbox" id="remember" />
//             <p>Xatırla</p>
//             </div>


//             <div>
//                 <a href="/" className='fogot-pass'>Şifrəni unutmusan?</a>
//             </div>
//             </div>


//           </label>
// </div>



// <div className="reg-enter-side">
// <div>
//     <button className='reg-enter-btn'>Daxil ol</button>
// </div>

// <div className='reg-enter-txt'>
//     <p>Hesab yoxdursa, <NavLink to={"/signUp"}>Qeydiyyatdan keç</NavLink></p>
// </div>
// </div>

//         </form>
//     </div>
//     </>
//   )
// }

// export default Register





import React, { useState } from 'react';
import "./register.css";
import { NavLink, useNavigate } from 'react-router';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    
    const response = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
    const users = await response.json();

    if (users.length > 0) {
      // alert("Xoş gəldiniz!");
      localStorage.setItem('user', JSON.stringify(users[0]));
      navigate('/');
    } else {
      alert("E-mail və ya şifrə səhvdir!");
    }
  };

  return (
    <div className="register-container">
      <div className="reg-head-txt">
        <h2 className="heading-register">Hesaba daxil olun</h2>
        <p>Hesaba daxil olmaq  üçün aşağıdakı xanaları doldurun.</p>
      </div>
      <form className="sign-form" onSubmit={handleLogin}>
        <div className='reg-holders'>
          <input 
            className="register-input" 
            type="email" 
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            className="register-input" 
            type="password" 
            placeholder="Şifrə"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="under-pass">
                <div className='checkbox'>
            <input type="checkbox" id="remember" />
            <p>Xatırla</p>
            </div>


            <div>
                <a href="/" className='fogot-pass'>Şifrəni unutmusan?</a>
            </div>
            </div>
        </div>
        
        <div className="reg-enter-side">
          <button type="submit" className='reg-enter-btn'>Daxil ol</button>
          <div className='reg-enter-txt'>
            <p>Hesab yoxdursa, <NavLink to={"/signUp"}>Qeydiyyatdan keç</NavLink></p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Register;