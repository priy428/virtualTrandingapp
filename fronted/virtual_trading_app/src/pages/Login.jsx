// import React, { useState } from "react";
// import axios from "axios";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault(); // stop page refresh
//     setLoading(true);
//     setErrorMsg("");

//     try {
//       const response = await axios.post("http://localhost:4000/api/user/login", {
//         email,
//         password,
//       });

//       if (response.data.token) {
//         console.log("Login successful:", response.data);
//         localStorage.setItem("token", response.data.token);
//         // Redirect user or update app state here after login
//       } else {
//         setErrorMsg("Login failed: Token not received");
//       }
//     } catch (error) {
//       setErrorMsg(
//         error.response?.data?.message || "Login failed. Please try again."
//       );
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="max-h-screen flex items-center justify-center bg-blue-100">
//       <form onSubmit={handleSubmit} className="bg-red p-6 rounded-2xl shadow-md w-100">
//         <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>

//         {errorMsg && (
//           <p className="text-red-600 text-center mb-3">{errorMsg}</p>
//         )}

//         <div className="mb-3">
//           <label className="block mb-2">Email:</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full border rounded p-2"
//             disabled={loading}
//           />
//         </div>

//         <div className="mb-3">
//           <label className="block mb-2">Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full mb-2 border rounded p-2"
//             disabled={loading}
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-30 mt-2 bg-blue-500 text-black py-2 rounded hover:bg-blue-100 transition"
//           disabled={loading}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// }



// import React, { useState } from "react";
// export default function Login () {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault(); // stop page refresh
//     console.log("Form submitted:", { email, password });
//     // here you can call your API
//   };

//   return (
//     <div className="max-h-screen flex items-center justify-center bg-blue-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-red p-6 rounded-2xl shadow-md w-100"
//       >
//         <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>

//         <div className="mb-3">
//           <label className="block mb-2">Email:</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full border rounded p-2"
//           />
//         </div>

//         <div className="mb-3">
//           <label className="block mb-2">Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full mb-2 border rounded p-2"
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-30 mt-2 bg-blue-500 text-black py-2 rounded hover:bg-blue-100 transition"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// // import React, { useContext, useEffect, useState } from 'react'
// // // import { AppContext } from '../context/AppContext'
// // import axios from 'axios'
// // import { toast } from 'react-toastify'
// // import { useNavigate } from 'react-router-dom'

// // const Login = () => {

// //   // const {backendUrl, token, setToken} = useContext(AppContext)
// //   const navigate = useNavigate()

// //   const [state, setState] = useState('Sign Up')
// //   const [email, setEmail] = useState('')
// //   const [password, setPassword] = useState('')
// //   const [name, setName] = useState('')

// //   const onSubmitHandler = async (event) => {
// //     event.preventDefault()

// //     try {
// //       if (state === 'Sign Up') {
// //         const {data} = await axios.post(backendUrl + '/api/user/register',{name,password,email})
// //         if (data.success) {
// //           //localStorage.setItem('token',setToken)
// //           localStorage.setItem('token',data.token)
// //           setToken(data.token)
// //         }else{
// //           toast.error(data.message)
// //         }

// //       } else {

// //         const {data} = await axios.post(backendUrl + '/api/user/login',{password,email})
// //         if (data.success) {
// //           localStorage.setItem('token',data.token)
// //           setToken(data.token)
// //         }else{
// //           toast.error(data.message)
// //         }
// //       }
// //     } catch (error) {
// //       toast.error(error.message)
// //     }

// //   }

// //   useEffect(()=>{
// //     if (token) {
// //       navigate('/')
// //     }
// //   },[token])

// //   return (
// //     <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
// //         <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:mon-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
// //           <p className='text-2xl font-semibold'>{state === 'Sign Up' ? "Create Account" : "login"}</p>
// //           <p>Please {state === 'Sign Up' ? "Sign Up" : "log in"} to book appointment</p>
// //           {
// //             state === 'Sign Up' &&          
// //             <div className='w-full'>
// //               <p>Full Name</p>
// //             <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" onChange={(e)=> setName(e.target.value)} value={name} required />
// //           </div>
// //           }
// //           <div className='w-full'>
// //             <p>Email</p>
// //             <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" onChange={(e)=> setEmail(e.target.value)} value={email} required />
// //           </div>
// //           <div className='w-full'>
// //             <p>Password</p>
// //             <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" onChange={(e)=> setPassword(e.target.value)} value={password} required />
// //           </div>
// //           <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base'>{state === 'Sign Up' ? "Create Account" : "login"}</button>
// //           {
// //             state === 'Sign Up' 
// //             ? <p>Already have an account? <span onClick={()=>setState('Login')} className='text-primary underline cursor-pointer'>Login here</span></p>
// //             : <p>Create an new account? <span onClick={()=>setState('Sign Up')} className='text-primary underline cursor-pointer'>click here</span></p>
// //           }
// //         </div>

// //     </form>
// //   )
// // }

// // export default Login
import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Logging in:\nEmail: ${email}\nPassword: ${password}`
    );
    // Add your login API logic here
  };

  return (
    <form onSubmit={handleSubmit} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] border rounded-xl text-zinc-600 text-sm shadow-lg">
        <p className="text-2xl font-semibold">Login</p>
        <p>Please login </p>
        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>
        <div className="w-full">
          <p>Password</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded-md text-base mt-2 hover:bg-blue-700 font-medium"
        >
          Login
        </button>
        <p>
          Don't have an account?{" "}
          <a href="/register" className="text-blue-600 underline cursor-pointer">
            Sign Up
          </a>
        </p>
      </div>
    </form>
  );
}

