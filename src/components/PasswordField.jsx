import React, { useContext, useEffect, useState } from 'react';
import { generatePassword } from '../utils/generatePassword';
import { PasswordContext } from '../context/PasswordContext';
import {CopyButton} from './buttons/CopyButton';

const PasswordField = () => {
  const {password, setPassword, length} = useContext(PasswordContext);

  useEffect(()=>setPassword(generatePassword(length)),[length])

  const handleCopy = () =>{
    if (!password) return;
    navigator.clipboard.writeText(password)
      .then(()=> alert("Password has been copied!"))
      .catch(() => alert("Failed to copy to clipboard"))
  }
  return (
    <>
      <textarea className="bg-gray-400 mt-30 w-150 h-16 rounded-4xl text-center flex items-center justify-center resize-none pt-3 text-2xl border-4 border-green-600 placeholder-gray focus:outline-none focus:ring-0" placeholder="Your password will appear here" readOnly value ={password}>
      </textarea>
      <CopyButton btntext = "Copy Pass" onClick={handleCopy}/>
    </>
  )
}

export default PasswordField