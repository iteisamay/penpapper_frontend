import React, { useState } from 'react'
import Workspace from '../components/Workspace'
import Sidemenu from '../components/Sidemenu'
import { FaAngleDown } from "react-icons/fa6";
import { FaCaretRight } from "react-icons/fa";

import { workspace_add_new_priamry_submenu } from '../utils/Menuitem'
import Topmenu from '../components/Topmenu';
function EnglishWorkspace() {
    const [component, setComponent] = useState('workspace')
    const [showPrimarySubmenu, setShowPrimarySubmenu] = useState(false)
    const [secondarySubMenu, setSecondarySubMenu] = useState(false)
    const togglePrimarySubMenu = (e) => {
        if (secondarySubMenu) {
            toggleSecondarySubMenu();
        }
        setShowPrimarySubmenu(!showPrimarySubmenu);
    }

    const toggleSecondarySubMenu = (e) => {
        setSecondarySubMenu(!secondarySubMenu);
    }

    const goTouserpage = () => {
        console.log("Going user page.");
    }

    return (
        <div>
            {/* SideNav menu */}
            <Sidemenu setComponent={setComponent} />
            {/* maincontent */}
            <div className='ml-[175px] '>
                {/* topmenu */}
                <Topmenu/>
                {/* selected options */}
                {component === 'workspace' && <Workspace />}
            </div>
        </div>
    )
}

export default EnglishWorkspace