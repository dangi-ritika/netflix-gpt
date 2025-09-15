import React from 'react'
import Header from './Header'
import {useState} from 'react'

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const toggleSignInFrom =() =>{
   setIsSignIn( !isSignIn)
  }
  return (
    <div>
      <Header/>
      <div>
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/0b0dad79-ad4d-42b7-b779-8518da389976/web/IN-en-20250908-TRIFECTA-perspective_0647b106-80e1-4d25-9649-63099752b49a_large.jpg" alt="Logo" />
      </div>
      <form className='w-4/12 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col gap-4 bg-black/75 p-16 rounded-md'>
        <h1 className="text-3xl font-bold">{isSignIn ? "Sign In" : "Sign Up"}</h1>
        {!isSignIn && (
          <input type="text" placeholder="Name" className="w-full px-4 py-3 bg-black/0 rounded-md border border-gray-600"/>
        )}
        <input type="text" placeholder="Email or mobile number" className="w-full px-4 py-3 bg-black/0 rounded-md border border-gray-600"/>
        <input type="password" placeholder="password" className="w-full px-4 py-3 bg-black/0 rounded-md border border-gray-600"/>
        <button className="bg-red-600 px-4 py-3 rounded-md w-full">{isSignIn ? "Sign In" : "Sign Up"}</button>
        <p className="py-4 cursor-pointer" onClick={toggleSignInFrom}>{isSignIn ? "New to Netflix? Sign Up Now" : "Already have an account? Sign In"}</p>
      </form>
    </div>
  )
}

export default Login