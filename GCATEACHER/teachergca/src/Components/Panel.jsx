
import { NavLink } from "react-router-dom";
import Img from "../assets/logo.png";
import { GraduationCap, ImageUp } from 'lucide-react';

function Panel() {
    return (
        <>
            <div className="min-w-70 h-full flex flex-col p-5 gap-y-5 bg-white font-[Poppins] ">
                <div className="min-w-70 h-full fixed">
                    {/* Upper */}
                    <div className="bg-white h-20 flex items-center rounded-xl">
                        <img src={Img} alt="" className="w-20" />
                        <h1>Honesto</h1>
                    </div>

                    {/* Lower */}
                    <div className="bg-white h-190 flex flex-col gap-y-3 rounded-xl p-5">

                        <NavLink to="/Classes" className={({ isActive }) =>
                            `relative flex items-center h-15 rounded-lg transition-all duration-200
                                ${isActive
                                ? "text-[#1c882abe]"
                                : "hover:text-[#1c882abe]"
                            }`}>
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <div className="absolute -left-10 w-5 h-10 bg-linear-to-tr from-[#2cf689] to-[#1c882a] rounded-r-full"></div>
                                    )}
                                    <span className="flex gap-x-2 items-center">
                                        <GraduationCap />
                                        Classes
                                    </span>
                                </>
                            )}
                        </NavLink>

                        <NavLink to="/Uploads" className={({ isActive }) =>
                            `relative flex items-center h-15 rounded-lg transition-all duration-200
                                ${isActive
                                ? "text-[#1c882abe]"
                                : "hover:text-[#1c882abe]"
                            }`}>
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <div className="absolute -left-10 w-5 h-10 bg-linear-to-tr from-[#2cf689] to-[#1c882a] rounded-r-full"></div>
                                    )}
                                    <span className="flex gap-x-2 items-center">
                                        <ImageUp />
                                        Uploads
                                    </span>
                                </>
                            )}
                        </NavLink>

                    </div>
                </div>

            </div>
        </>
    )
}

export default Panel