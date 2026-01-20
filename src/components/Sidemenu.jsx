import React, { useState } from 'react'
import { RiQuillPenAiFill } from 'react-icons/ri'
import MenuItem from './MenuItem'

function Sidemenu({setComponent}) { 
    const [sideMenuItems, setsideMenuItems] = useState([
        {parent:"Workspace",hasChild:false,parentOnclick:"workspace",children:[]},
        {parent:"Section",hasChild:true,children:[{itemName:"Section1",itemOnclickComponentLoad:"section1"},{itemName:"Section2",itemOnclickComponentLoad:"section2"}],parentOnclick:null},
        {parent:"Collection",hasChild:true,children:[{itemName:"Collection 1",itemOnclickComponentLoad:"Collection 1"},{itemName:"Collection 2",itemOnclickComponentLoad:"Collection 2"}],
        parentOnclick:null}
    ])
    return (
        <div className='h-screen w-[175px] bg-[#154064] fixed'>
            <div className='flex justify-center items-center mt-4'>
                <RiQuillPenAiFill size={20} color='#fff' className='mx-2 my-2' />
                <label htmlFor="" className='text-lg text-[#fff]'>PenPapper</label>
            </div>
            <div>
                {sideMenuItems && sideMenuItems.map((itemData,i)=>{
                    return (<MenuItem setComponent={setComponent} key={i} itemData={itemData}/>)
                })}
            </div>
        </div>
    )
}

export default Sidemenu