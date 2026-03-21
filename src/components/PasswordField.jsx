import React, { useContext, useEffect, useMemo, useState } from 'react';
import { generatePassword } from '../utils/generatePassword';
import { PasswordContext } from '../context/PasswordContext';
import {CopyButton} from './buttons/CopyButton';

const PasswordField = () => {
  const {length} = useContext(PasswordContext);
  const [copied, setCopied] = React.useState(false);

  const password = useMemo(()=>generatePassword(length),[length])
  

  const handleCopy = () =>{
    if (!password) return;
    navigator.clipboard.writeText(password)
      .then(()=> {
        setCopied(true);

        setTimeout(()=>setCopied(false),2000);
      })
      .catch(() => setCopied(false));
  }
  return (
    <>
      <textarea className="bg-gray-400 mt-30 w-150 h-16 rounded-4xl text-center flex items-center justify-center resize-none pt-3 text-2xl border-4 border-green-600 placeholder-gray focus:outline-none focus:ring-0" placeholder="Your password will appear here" readOnly value ={password}>
      </textarea>
      <CopyButton btntext = {copied? "Copied!":"Copy"} onClick={handleCopy}/>
    </>
  )
}

export default PasswordField