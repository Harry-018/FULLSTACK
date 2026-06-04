import SubGrade from "./SubGrade"
import { Star } from "lucide-react"
import { useState } from "react";

function MainGrade({ mainGradeSubject, mainGrade, onAdd, onLess, subGrade, subGradeNiche, subGradeId }) {

    const [hideSubGrade, showSubGrade] = useState(false); // for showing minorSujects



    return (
        <>
            <div className="flex flex-col gap-y-3">
                {/*accordion*/}
                <button onClick={() => showSubGrade(!hideSubGrade)}
                    className={`z-10 w-full min-h-15 flex justify-between items-center p-2 border border-[#1c882a] text-[#1c882a] rounded-lg text-sm cursor-pointer
                    ${hideSubGrade
                            ? "border bg-[#1c882a] text-white shadow-md duration-200 ease-in-out"
                            : "bg-white"
                        }`}>
                    <span>{mainGradeSubject}</span>
                    <span className="flex items-center">
                        <Star className={`w-5 ${mainGrade > 0
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-400"
                            }`} />
                        <span className="w-8 text-center">{mainGrade}</span>
                    </span>
                </button>

                {/*this will show after clicking accordion*/}

                <div className={`w-full transition-all z-0 duration-200
                ${hideSubGrade
                        ? "opacity-100 translate-y-0 min-h-full"
                        : "opacity-0 -translate-y-10 max-h-0"
                    }`}>
                    {subGradeNiche.map((niche, index) => {
                        const uniqueKey = `${subGradeId}-${index}`;

                        return (
                            <SubGrade
                                key={index}
                                subGradeNiche={niche}
                                subGrade={subGrade[uniqueKey] || 0}

                                onAdd={() => onAdd(uniqueKey)}
                                onLess={() => onLess(uniqueKey)}
                            />
                        )
                    })}

                </div>




            </div >
        </>
    )
}

export default MainGrade