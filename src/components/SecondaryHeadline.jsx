import React, { useEffect, useRef, useState } from 'react'
import { MdDelete } from 'react-icons/md';

function SecondaryHeadline({ id, data, onChange, removeBlock }) {
    const update = (value) => onChange(id, { text: value });
    const textareaRef = useRef(null);
    const [textCount, setTextCount] = useState(0)
    const outerDivRef = useRef();
    const [deleteiIcon, setDeleteiIcon] = useState(true)

    const textLimit = 100;
    const handleChange = (e) => {
        let value = e.target.value;
        update(value);
        const el = textareaRef.current;
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
    };

    useEffect(() => {
        if (data.text) {
            setTextCount(data.text.length);
            let outerDiv = outerDivRef.current;
            const el = textareaRef.current;
            el.style.height = "auto";
            el.style.height = el.scrollHeight + "px";
            if (data.text.length > textLimit) {
                outerDiv.style.outline = "2px solid red";
            } else {
                outerDiv.style.outline = "none";
            }
        }

    }, [data.text])

    return (
        <div className='bg-[#f1f1f4] py-2 px-4 my-4 relative' ref={outerDivRef}>
            {deleteiIcon && <div className="absolute bottom-0 right-[-40px] cursor-pointer" onClick={(e) => removeBlock(id)}>
                <MdDelete size={25} />
            </div>}
            <div className='flex justify-between'>
                <label htmlFor="" className='text-l uppercase font-semibold pl-4'>Secondary Headline</label>
                <span>{textCount}/{textLimit}</span>
            </div>
            <div>
                <textarea name="" ref={textareaRef} id="" value={data.text || ""} onChange={(e) => handleChange(e)} className='w-full border-l-2 border-black outline-none text-2xl font-bold px-2 py-2 resize-none overflow-hidden bg-transparent text-[#3a3636f6]' ></textarea>
            </div>
        </div>
    )
}

export default SecondaryHeadline