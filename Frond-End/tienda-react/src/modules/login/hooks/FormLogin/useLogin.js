import { useState } from "react";
import { modelLogin } from "../../utils/modelLogin";

export const useLogin = () => {
  const [login,setLogin] = useState(modelLogin());
  
  const addLogin = (inptName,vlInpt) => {
    setLogin({
      ...login,
      [inptName] : vlInpt
    })
  }

  const clearLogin = () => { setLogin(modelLogin()); }

  return{
    addLogin,
    clearLogin,
    login
  }
}