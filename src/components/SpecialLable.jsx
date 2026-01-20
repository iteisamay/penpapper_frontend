import React from 'react'
import { GrFormClose } from "react-icons/gr";


function SpecialLable({lableText,indx,deleteCB}) {

  return (
    <div className='px-2 py-1 bg-gray-500 text-slate-200 rounded flex gap-x-2 justify-between items-center'>
        <div>
            <label>{lableText}</label>
        </div>
        <div onClick={(e)=>{deleteCB(indx)}}>
            <GrFormClose/>
        </div>
    </div>
  )
}

export default SpecialLable