import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";
import { User, Lock } from 'lucide-react';
function Login() {
    return (
        <>
            <div className="flex w-screen h-screen items-center justify-center font-[Poppins]">
                <img src={Logo} alt="" className="w-lg z-0 fixed -translate-y-70" />
                <div className="z-10 flex flex-col items-center justify-center shadow-xl w-125 h-125 bg-white rounded-[40px] space-y-5">
                    <div className="flex items-center">
                        <img src={Logo} alt="GCA Logo" className="w-20" />
                        <p className="leading-4 text-lg font-[PoppinsBold]">GRACE CHRISTIAN <br /> ACADEMY OF CAVITE INC.</p>
                    </div>

                    <div className="flex flex-col items-center w-full gap-y-10">
                        <h1 className="text-3xl font-[PoppinsBold]">LOGIN</h1>
                        <div className="w-[90%] flex flex-col items-center gap-y-3">

                            <h1>Login using your Grace Christian Academy Account</h1>

                            {/* INPUT USERNAME */}
                            <div className="relative w-full">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input type="text" id="teacherUsername" className="w-full border rounded-md h-12 border-neutral-400 pl-10 pr-2 focus:outline-none focus:border-neutral-600" placeholder="Username" />
                            </div>
                            {/* INPUT PASSWORD */}
                            <div className="relative w-full">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input type="text" id="teacherPassword" className="w-full border rounded-md h-12 border-neutral-400 pl-10 pr-2 focus:outline-none focus:border-neutral-600" placeholder="Password" />
                            </div>

                            <Link to="Classes" className="w-full rounded-md h-12 flex justify-center items-center border-neutral-400 bg-[#1c882aa6] text-white font-[PoppinsBold] cursor-pointer hover:bg-[#1c882adc] transition-colors duration-100 ">
                                <button>LOGIN</button>
                            </Link>
                        </div>


                    </div>

                </div>
            </div>
        </>
    )
}
export default Login