import { Star } from "lucide-react"
import SpecialtyGrade from "./SpecialtyGrade"
import { useState } from "react"

function GradingSystem({ subjectName, MainGrade }) {

    const [hidden, showHidden] = useState(false); // shows specialtyGrade

    return (
        <>
            <div className="w-full flex flex-col gap-y-2 font-[Poppins] text-[#1c882a]">

                <button onClick={() => showHidden(!hidden)} className={`cursor-pointer w-full flex justify-between items-center p-5 rounded-xl border border-[#1c882a] h-20 ${hidden
                    ? " border-0 shadow-md"
                    : "bg-white text-[#1c882a]"
                    }`} >
                    <span className="text-md">{subjectName}</span>
                    <span className="flex text-md items-center gap-x-2">
                        <Star
                            className={`w-5 ${MainGrade > 0
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-400"
                                }`}
                        /> {MainGrade}</span>
                </button>

                {/* this is disabled */}
                {hidden && (
                    <div className="w-full h-50 ">
                        <SpecialtyGrade specialty="English Reading" />
                        <SpecialtyGrade specialty="Tagalog Reading" />
                        <SpecialtyGrade specialty="Cursive Writing" />
                        <SpecialtyGrade specialty="Writing" />
                    </div>)}
            </div>

        </>
    )
}

export default GradingSystem