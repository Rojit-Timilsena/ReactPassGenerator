import React from 'react';
import '../../styles/passcopybtn.css'


export const CopyButton = (props) => {
  return (
    <div className="rainbow relative z-0 bg-white/15 overflow-hidden p-0.5 flex items-center justify-center rounded-full hover:scale-105 transition duration-300 active:scale-100 mt-7">
        <button className="px-8 text-sm py-3 text-white rounded-full font-medium bg-gray-900/80 backdrop-blur" onClick={props.onClick}>
            {props.btntext}
        </button>
    </div>
  )
}

export default CopyButton