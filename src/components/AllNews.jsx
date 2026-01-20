import React, { useState } from 'react'
import { CgProfile } from "react-icons/cg";
import { CiClock1 } from "react-icons/ci";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaCaretRight } from 'react-icons/fa6';

const AllNews = () => {
    const [showThreeDotMenu, setShowThreeDotMenu] = useState(false)
    const toggleThreeDotMenu = (e) => {
        console.log(e);
        setShowThreeDotMenu(!showThreeDotMenu);
    }
    return (
        <div>
            <div className='relative bg-[#eff0f2] w-[90%] my-6 py-6 px-4 m-auto'>
            <div className='flex gap-2 w-[80%] pb-2 justify-start items-start'>
                <div className='bg-[#4f5050] text-white text-[10px] px-1.5 py-0.5 font-bold uppercase'> Open </div>
                <div className='bg-[#4f5050] text-white text-[10px] px-1.5 py-0.5 font-bold uppercase'> Video </div>
            </div>

            <h2 className='text-[#1d0101] text-lg mb-[10px]'>অনুদান ফিরিয়ে জৌলুসহীন পুজো, রুজিতে কোপ পড়লেও আন্দোলনের পাশে আলোকশিল্পী</h2>

            <div className='flex gap-2 w-[80%] pb-0 justify-start items-start'>
                <div className='p-2 flex justify-center items-center text-black text-[10px] px-1.5 py-0.5'>   
                    <div><CgProfile size={15} color='#3d3d3c' className='mr-1'/></div>
                    <label className='text-sm select-none'>Nabin Paul</label>
                </div>
                <div className='flex justify-center items-center text-black text-[10px] px-1.5 py-0.5 bg-[#d1d1d1] rounded'>
                    <div><CiClock1 size={15} color='#3d3d3c' className='mr-1' /></div>
                    <label className='text-sm select-none'>15th Dec,2025 </label>
                </div>
            </div>
            <div className='absolute right-4 top-1/2 translate-y-[-50%]'>
                <BsThreeDotsVertical size={25} onClick={(e)=>toggleThreeDotMenu(e)} />
                <div className='relative'>
                    {showThreeDotMenu &&
                    (<div className='w-[160px] absolute right-4 top-[-10px] bg-white border border-[#a2acc1]'>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Delete</label></div>
                    </div>)}
                </div>
            </div>
        </div>
        <div className='relative bg-[#eff0f2] w-[90%] my-6 py-6 px-4 m-auto'>
            <div className='flex gap-2 w-[80%] pb-2 justify-start items-start'>
                <div className='bg-[#4f5050] text-white text-[10px] px-1.5 py-0.5 font-bold uppercase'> Open </div>
                <div className='bg-[#4f5050] text-white text-[10px] px-1.5 py-0.5 font-bold uppercase'> Video </div>
            </div>

            <h2 className='text-[#1d0101] text-lg mb-[10px]'>অনুদান ফিরিয়ে জৌলুসহীন পুজো, রুজিতে কোপ পড়লেও আন্দোলনের পাশে আলোকশিল্পী</h2>

            <div className='flex gap-2 w-[80%] pb-0 justify-start items-start'>
                <div className='p-2 flex justify-center items-center text-black text-[10px] px-1.5 py-0.5'>   
                    <div><CgProfile size={15} color='#3d3d3c' className='mr-1'/></div>
                    <label className='text-sm select-none'>Nabin Paul</label>
                </div>
                <div className='flex justify-center items-center text-black text-[10px] px-1.5 py-0.5 bg-[#d1d1d1] rounded'>
                    <div><CiClock1 size={15} color='#3d3d3c' className='mr-1' /></div>
                    <label className='text-sm select-none'>15th Dec,2025 </label>
                </div>
            </div>
            <div className='absolute right-4 top-1/2 translate-y-[-50%]'>
                <BsThreeDotsVertical size={25} onClick={(e)=>toggleThreeDotMenu(e)} />
                <div className='relative'>
                    {showThreeDotMenu &&
                    (<div className='w-[160px] absolute right-4 top-[-10px] bg-white border border-[#a2acc1]'>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Delete</label></div>
                    </div>)}
                </div>
            </div>
        </div>
        <div className='relative bg-[#eff0f2] w-[90%] my-6 py-6 px-4 m-auto'>
            <div className='flex gap-2 w-[80%] pb-2 justify-start items-start'>
                <div className='bg-[#4f5050] text-white text-[10px] px-1.5 py-0.5 font-bold uppercase'> Open </div>
                <div className='bg-[#4f5050] text-white text-[10px] px-1.5 py-0.5 font-bold uppercase'> Video </div>
            </div>

            <h2 className='text-[#1d0101] text-lg mb-[10px]'>অনুদান ফিরিয়ে জৌলুসহীন পুজো, রুজিতে কোপ পড়লেও আন্দোলনের পাশে আলোকশিল্পী</h2>

            <div className='flex gap-2 w-[80%] pb-0 justify-start items-start'>
                <div className='p-2 flex justify-center items-center text-black text-[10px] px-1.5 py-0.5'>   
                    <div><CgProfile size={15} color='#3d3d3c' className='mr-1'/></div>
                    <label className='text-sm select-none'>Nabin Paul</label>
                </div>
                <div className='flex justify-center items-center text-black text-[10px] px-1.5 py-0.5 bg-[#d1d1d1] rounded'>
                    <div><CiClock1 size={15} color='#3d3d3c' className='mr-1' /></div>
                    <label className='text-sm select-none'>15th Dec,2025 </label>
                </div>
            </div>
            <div className='absolute right-4 top-1/2 translate-y-[-50%]'>
                <BsThreeDotsVertical size={25} onClick={(e)=>toggleThreeDotMenu(e)} />
                <div className='relative'>
                    {showThreeDotMenu &&
                    (<div className='w-[160px] absolute right-4 top-[-10px] bg-white border border-[#a2acc1]'>
                        <div className='text-lg my-2 pl-2 select-none hover:bg-slate-300'><label>Delete</label></div>
                    </div>)}
                </div>
            </div>
        </div>
        </div>
        

    )
}

export default AllNews