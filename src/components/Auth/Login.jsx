import React, { useState } from 'react'

const Login = ({handleLogin}) => {
  const [email,setEmail] = useState("")
  const [password, setPassword] = useState("")
    const submitHandler = (e) =>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center bg-cover bg-center'
      style={{ backgroundImage: "url('/img/background_login.jpg')" }}>
      <div className='border-2 rounded-xl border-teal-600 p-20'>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className='flex flex-col items-center justify-center'>

{/* For email */}
            <input value={email} onChange={(e)=>{
              // console.log(e.target.value)
              setEmail(e.target.value)
            }} required className='outline-none bg-transparent border-2 border-teal-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-grey-400' type="email" placeholder='Enter Email' />

{/* For password */}

            <input value={password} onChange={(e)=>{
              // console.log(e.target.value)
              setPassword(e.target.value)
            }} required className='outline-none bg-transparent border-2 border-teal-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-grey-400'  type="password" placeholder='Enter Password' />

{/* For button */}

            <button className='mt-7 text-white border-none outline-none hover:bg-teal-700 font-semibold bg-teal-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-grey-400'>Log In</button>
        </form>
      </div>
    </div>
  )
}

export default Login



// 25:08 useState