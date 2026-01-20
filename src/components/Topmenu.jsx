import React, { useState } from 'react'
import { FaAngleDown, FaCaretRight } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

function Topmenu() {
    const [secondarySubMenu, setSecondarySubMenu] = useState(false)
    const [showPrimarySubmenu, setShowPrimarySubmenu] = useState(false);
    const navigator=useNavigate();
    const togglePrimarySubMenu = (e) => {
        if (secondarySubMenu) {
            toggleSecondarySubMenu();
        }
        setShowPrimarySubmenu(!showPrimarySubmenu);

    }

    const toggleSecondarySubMenu = (e) => {
        setSecondarySubMenu(!secondarySubMenu);
    }

    const goToNav = (path) => {
        navigator(path);
    }

    return (
        <div className='pt-2 px-4 h-[80px] flex justify-between items-center  bg-[#e2eaff]'>
            <div className='ml-2 px-2 py-2 h-[40px] relative bg-[#154064] flex justify-between items-center'>
                <div className='mr-2'><label className=' text-lg text-[#fff] select-none' onClick={(e) => togglePrimarySubMenu(e)}>Add New</label></div>
                <div onClick={(e) => togglePrimarySubMenu(e)}><FaAngleDown color='#fff' /></div>
                {showPrimarySubmenu &&
                    (<div className='w-[160px] absolute left-0 top-[40px] z-30 bg-white border border-[#a2acc1]'>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300' onClick={(e)=>{goToNav('/story/text')}}><label>Text Story</label></div>
                        <div className='flex justify-between items-center text-lg my-2 pl-2 select-none hover:bg-slate-300' onClick={(e) => toggleSecondarySubMenu(e)}><label>Templates</label><label><FaCaretRight /></label></div>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Breaking News</label></div>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Push Notification</label></div>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Colletion</label></div>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>User</label></div>
                    </div>)}
                {secondarySubMenu &&
                    (<div className='w-[160px] absolute left-[162px] top-[80px] z-30 bg-white border border-[#a2acc1]'>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Text</label></div>
                        <div className='flex justify-between items-center text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Video</label></div>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Photo</label></div>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Interview</label></div>
                    </div>)}
            </div>
            <div className='mx-4 pt-2 flex justify-between items-center' onClick={(e) => goToNav('/profile')}>
                <div className='w-10 h-10 bg-blue-400 rounded-[50%] mr-2'></div>
                <div><label className='text-sm font-medium uppercase'>Subhradip Majumder</label></div>
            </div>
        </div>
    )
}

export default Topmenu