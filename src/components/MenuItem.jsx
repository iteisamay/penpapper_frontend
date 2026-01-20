import React, { useEffect, useRef, useState } from 'react'
import { AiFillCaretDown } from "react-icons/ai";

function MenuItem({ itemData, setComponent }) {
    let { parent, hasChild, parentOnclick, children } = itemData
    const [showSubMenu, setShowSubMenu] = useState(false);
    const parentRef = useRef(null);
    const hideToggleSubment = (e) => {
        e?.stopPropagation();
        setShowSubMenu(!showSubMenu);

    }

    useEffect(() => {
        const el = parentRef.current;
        if (!el) return;

        const handleClick = (e) => {
            if (hasChild) {
                hideToggleSubment(e);
            } else {
                setComponent(parentOnclick);
            }
        };

        el.addEventListener("click", handleClick);

        return () => {
            el.removeEventListener("click", handleClick);
        };
    }, [hasChild, parentOnclick, hideToggleSubment]);


    return (
        <div className='select-none'>
            <div
                className='w-[90%] ml-4 flex justify-between items-center p-3 cursor-pointer'
                ref={parentRef}
            >
                <label className='cursor-pointer font-medium text-sm text-[#fff]'>{parent}</label>
                {hasChild && (<span className={`transition-transform duration-300 ${showSubMenu ? 'rotate-180' : ''}`}>
                    <AiFillCaretDown size={20} color='#fff' />
                </span>)}
            </div>
            <div
                className={`
                    grid transition-[grid-template-rows] duration-300 ease-in-out
                    ${showSubMenu ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
                `}
            >
                <div className='overflow-hidden'>
                    <div className='ml-8 flex flex-col w-[50%] border-l border-gray-600 pl-4 py-2'>
                        {children && children.map((child, i) => (
                            <div key={i} className='py-1 text-[#fff] hover:text-white transition-colors' onClick={(e) => { setComponent(child.itemOnclickComponentLoad) }}>
                                {child.itemName}

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MenuItem