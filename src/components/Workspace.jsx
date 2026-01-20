import React, { useState } from 'react'
import { CiSearch } from "react-icons/ci";
import AllNews from './AllNews';
import OpenNews from './OpenNews';
import SubmittedNews from './SubmittedNews';
import ApprovedNews from './ApprovedNews';

function Workspace() {
    const [queryParam, setQueryParam] = useState(null);
    const [activetab, setActivetab] = useState(1)
    const handleOnchage = (val) => {
        val = val.trim();
        if (val === "") {
            setQueryParam(null);
        }
        setQueryParam(val);
    }

    const chageTabValue=(val)=>{
        setActivetab(val);
    }
    return (
        <div>
            {/* search box */}
            <div className='bg-[#e2eaff] w-[90%] my-4 py-4 px-2 m-auto'>
                <div className='flex'>
                    <div className='w-[80%] pb-2 flex justify-start items-start border-b-[1px] border-blue-950'>
                        <div className='w-[2%] flex justify-center'><CiSearch size={20} color='#154064' /></div>
                        <div className='w-[98%] pl-2'>
                            <input className='w-full outline-none bg-transparent' type="text" placeholder='Search' onChange={(e) => { handleOnchage(e.target.value) }} />
                        </div>
                    </div>
                    <div className='w-[20%] px-4 flex justify-center items-start gap-x-6'>
                        <div><button className='border border-blue-950 px-4 py-2 hover:rounded rounded-sm'>Filter</button></div>
                        <div><button className='border border-blue-950 px-4 py-2 hover:rounded rounded-sm'>Bulk Action</button></div>
                    </div>
                </div>
                <div>{queryParam && `QUERY: ${queryParam}`}</div>
            </div>
            <div>
                <div className='w-[90%] m-auto pl-4 flex justify-start gap-x-12 text-lg border-b-2'>
                    <div className={activetab == 1 ? `border-b-2 border-black pb-[10px]` : ''} onClick={(e)=>{chageTabValue(1)}}>
                        <label>All</label>
                        <label className='text-sm mx-2 px-2 bg-slate-400' >500</label>
                    </div>
                    <div className={activetab == 2 ? `border-b-2 border-black pb-[10px]` : ''} onClick={(e)=>{chageTabValue(2)}}>
                        <label>Open</label>
                        <label className='text-sm mx-2 px-2 bg-slate-400' >500</label>
                    </div>
                    <div className={activetab == 3 ? `border-b-2 border-black pb-[10px]` : ''} onClick={(e)=>{chageTabValue(3)}}><label>Submitted</label>
                    <label className='text-sm mx-2 px-2 bg-slate-400' >500</label></div>
                    <div className={activetab == 4 ? `border-b-2 border-black pb-[10px]` : ''}onClick={(e)=>{chageTabValue(4)}}><label>Approved</label>
                    <label className='text-sm mx-2 px-2 bg-slate-400' >500</label></div>
                </div>
            </div>
            <div>
                {activetab===1 && <AllNews/>}
                {activetab===2 && <OpenNews/>}
                {activetab===3 && <SubmittedNews/>}
                {activetab===4 && <ApprovedNews/>}
            </div>
        </div>
    )
}

export default Workspace