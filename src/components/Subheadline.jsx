import React, { useRef, useState,useEffect } from 'react'

function Subheadline({ id, data, onChange }) {
    const update = (value) => onChange(id, { text: value });
    const textareaRef = useRef(null);
    const [textCount, setTextCount] = useState(0)
    const outerDivRef=useRef();
    const textLimit=150;
    const handleChange = (e) => {
            let value=e.target.value;
            update(value);
            const el = textareaRef.current;
            el.style.height = "auto";
            el.style.height = el.scrollHeight + "px";
        };
    
        useEffect(()=>{
            if(data.text){
                setTextCount(data.text.length);
            let outerDiv=outerDivRef.current;
            const el = textareaRef.current;
            el.style.height = "auto";
            el.style.height = el.scrollHeight + "px";
            if(data.text.length>textLimit){
                outerDiv.style.outline="2px solid red";
            }else{
                outerDiv.style.outline="none";
            }
            }
            
        },[data.text])

    return (
        <div className='bg-[#f1f1f4] py-2 px-4 my-4' ref={outerDivRef}>
            <div className='flex justify-between'>
                <label htmlFor="" className='text-l uppercase font-semibold pl-4'>Subheadline</label>
                <span>{textCount}/{textLimit}</span>
            </div>
            <div>
                <textarea name="" ref={textareaRef} id="" value={data.text || ""} onChange={(e) => handleChange(e)} className='w-full border-l-2 border-black outline-none text-xl font-medium px-2 py-2 resize-none overflow-hidden bg-transparent text-[#3a3636f6]' ></textarea>
            </div>
        </div>
    )
}

export default Subheadline