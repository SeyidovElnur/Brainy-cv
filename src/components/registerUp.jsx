// import React from 'react'
// import "./registerUp.css"
// import { NavLink } from 'react-router'

// function RegisterUp() {
//   return (
//     <>
//    <div className="register-container"> 
//         <div className="reg-head-txt">
//             <h2 className="heading-register">Qeydiyyatdan keçin</h2>
//         <p>Qeydiyyatdan keçmək üçün aşağıdakı xanaları doldurun.</p>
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
//               placeholder="Yeni şifrə"
              
//               id="password"   
//             />
//             <img src="../src/img/ph_eye.svg" alt="show password" title="Показать пароль" />
//   </div>

//             <div className="under-newpass">
               
//             <p>8 və ya daha çox simvoldan istifadə edin</p>
//             </div>




//           </label>




// <label> 
//   <div className="input-container">
//     <input
//               className="register-input"
//               type="password"
//               placeholder="Şifrəni təkrarla"
              
//               id="password"   
//             />
//             <img src="../src/img/ph_eye.svg" alt="show password" title="Показать пароль" />
//   </div>

            



//           </label>










// </div>



// <div className="reg-enter-side">
// <div>
//     <button className='reg-enter-btn'>Hesab yarat</button>
// </div>

// <div className='reg-enter-txt'>
//     <p>Hesab varsa,  <NavLink to={"/signIn"}>Daxil ol</NavLink></p>
// </div>
// </div>

//         </form>
//     </div>
//     </>
//   )
// }

// export default RegisterUp













import React, { useState } from 'react';
import "./registerUp.css";
import { NavLink, useNavigate } from 'react-router';

function RegisterUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Şifrələr uyğun gəlmir!");
      return;
    }


    try {
    // 2. ПРОВЕРКА: Существует ли такой email в db.json?
    const checkResponse = await fetch(`http://localhost:5000/users?email=${email}`);
    const existingUsers = await checkResponse.json();

    if (existingUsers.length > 0) {
      alert("Bu e-mail artıq qeydiyyatdan keçib!");
      return; // Останавливаем процесс, если юзер найден
    }

    const newUser = { email, password };

    // Отправка данных на json-server
    const response = await fetch('http://localhost:5000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    });

    if (response.ok) {
      alert("Qeydiyyat tamamlandı!");
      navigate('/signIn'); // Перенаправляем на вход
    }
    } catch (error) {
    console.error("Xəta:", error);
    alert("Sistemdə xəta baş verdi.");
  }
  };

  return (
    <div className="register-container">
      <div className="reg-head-txt">
        <h2 className="heading-register">Qeydiyyatdan keçin</h2>
        <p>Hesaba daxil olmaq  üçün aşağıdakı xanaları doldurun.</p>
      </div>
      <form className="sign-form" onSubmit={handleRegister}>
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
            placeholder="Yeni şifrə" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <input 
            className="register-input" 
            type="password" 
            placeholder="Şifrəni təkrarla" 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required 
          />
        </div>
        <div className="reg-enter-side">
          <button type="submit" className='reg-enter-btn'>Hesab yarat</button>
          <div className='reg-enter-txt'>
            <p>Hesab varsa, <NavLink to={"/signIn"}>Daxil ol</NavLink></p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default RegisterUp;