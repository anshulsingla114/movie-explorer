import { FaHome } from "react-icons/fa";
import { MdFavoriteBorder } from "react-icons/md";
import { NavLink} from 'react-router-dom'

function Header() {
  return (
    <div className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex" >
                    <NavLink 
                        to='/'
                        className="font-bold text-xl mt-3 ">
                        Movie Explorer
                    </NavLink>
                </div>
                <div className="flex space-x-4 ">
                    <NavLink
                        to='/'
                        className="flex items-center ">
                        <FaHome className="h-5 w-5 mr-2  "/>
                        Home
                    </NavLink>
                    <NavLink 
                        to='/favorites'
                        className={({ isActive }) =>
                            `flex items-center font-medium ${
                            isActive ? "text-blue-600" : "text-gray-700"
                        }`}>
                        <MdFavoriteBorder className="h-5 w-5 mr-2"/>
                        Favorites
                    </NavLink>
                </div>
            </div>
        </div>
    </div>  
  )
}

export default Header
