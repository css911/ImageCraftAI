import React from 'react'
import {assets} from "../assets/assets.js";
import {Link} from "react-router-dom";

const NavigationBar = () => {
    return (
        <div>
            <Link to='/'><img src={assets.navigationBarImage} alt="" className='w-28 sm:w-32 lg:w-40' /></Link>
        </div>
    )
}

export default NavigationBar;