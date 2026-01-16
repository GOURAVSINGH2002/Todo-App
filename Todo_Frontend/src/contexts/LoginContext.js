import React, { createContext, useContext } from 'react'

export const LoginContext = createContext({
  isloggedin: false,
  setIsloggedIn: ()=> {}
})

export const useLogin = () => {
  const {isloggedin, setIsloggedIn} = useContext(LoginContext);
  return {isloggedin, setIsloggedIn};
}
