import React from 'react';
import { useContext } from 'react';
import { PasswordContext } from '../context/PasswordContext';

const Pagetitle = () => {
  return (
    <div className="bg-gray-400 w-200 rounded-3xl py-8 mt-20 h-25 ">
      <h1 className="text-black text-3xl bold text-center mt-">Password Generator</h1>
    </div>
  )
}

export default Pagetitle