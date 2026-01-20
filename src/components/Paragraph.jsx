import React, { useEffect, useRef, useState } from 'react'

function Paragraph({ id, data, onChange }) {
    const update = (value) => onChange(id, { text: value });
    const textareaRef = useRef(null);
    const handleChange = (e) => {
        let value=e.target.value;
        update(value);
        const el = textareaRef.current;
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
    };

    useEffect(()=>{
        const el = textareaRef.current;
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
    })

    return (
        <div className='bg-[#f1f1f4] py-2 px-4 my-4'>
            <div className='flex justify-between'>
                <label htmlFor="" className='text-l uppercase font-semibold pl-4'>Paragraph</label>
            </div>
            <div>
                <textarea name="" ref={textareaRef} id="" value={data.text || ""} onChange={(e) => handleChange(e)} className='w-full border-l-2 border-black outline-none text-lg font-semibold px-2 py-2 resize-none overflow-hidden bg-transparent text-[#3a3636f6]' ></textarea>
            </div>
        </div>
    )
}

export default Paragraph