import React from 'react'
import { useNavigate } from 'react-router-dom';

function StoryTopMenu({ toggleStoryDescPanel, onSubmit, onSaveDraft }) {
    const navigator = useNavigate();
    const goToNav = (path) => {
        navigator(path);
    }
    return (
        <div>
            <div className='px-4 h-[80px] flex justify-end items-center  bg-[#1c336c]'>
                <div className='mx-4 pt-2 flex justify-between items-center' onClick={(e) => goToNav('/profile')}>
                    <div className='w-10 h-10 bg-blue-400 rounded-[50%] mr-2'></div>
                    <div><label className='text-sm text-white font-medium uppercase'>Subhradip Majumder</label></div>
                </div>
            </div>
            <div className='w-1/2 pt-4 px-2 mx-auto flex justify-between'>
                <div className='flex gap-x-4 h-auto justify-center items-center'>
                    <div className='bg-gray-700 text-gray-200 px-2 py-1'>
                        <label className='text-xl font-semibold'>TEXT</label>
                    </div>
                    <div>
                        <label className='text-gray-700'>1 words / 6 characters / 2 min to read</label>
                    </div>
                </div>
                <div className='flex gap-x-4'>
                    <div><button type="button" className="text-fg-brand bg-neutral-primary border border-gray-800 hover:border-green-800 hover:bg-green-800 hover:text-white focus:ring-4 focus:ring-brand-subtle font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none uppercase" onClick={onSubmit}>Submit</button></div>
                    <div><button type="button" className="text-fg-brand bg-neutral-primary border border-gray-800 hover:border-blue-800 hover:bg-blue-800 hover:text-white focus:ring-4 focus:ring-brand-subtle font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none uppercase" onClick={(e) => { toggleStoryDescPanel() }}>Manage</button></div>
                    <div><button type="button" className="text-fg-brand bg-neutral-primary border border-gray-800 hover:border-gray-500 hover:bg-gray-500 hover:text-white focus:ring-4 focus:ring-brand-subtle font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none uppercase" onClick={onSaveDraft}>Save as Draft</button></div>
                </div>
            </div>
        </div>

    )
}

export default StoryTopMenu