import { useState } from "react"
import { Star } from "lucide-react"


function SpecialtyGrade({ specialty }) {

    const [subGrade, setsubGrade] = useState(0); //

    function onAdd() {
        setsubGrade((prevStar) => Math.min(prevStar + 1, 5))
    }
    function onLess() {
        setsubGrade((prevStar) => Math.max(prevStar - 1, 0))
    }


    return (
        <>
            <span className="flex justify-between items-center px-10 py-3">
                <span className="text-sm">{specialty}</span> {/*specialty name passed to parent component as props*/}
                <span className="flex text-sm items-center gap-x-2">
                    <Star
                        className={`w-5 ${subGrade > 0
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-400"
                            }`}
                    />
                    <span className="text-center w-4">{subGrade}</span>

                    {/*Subtract Button min 0*/}
                    <button
                        onClick={onLess}
                        className="bg-[#ef4136be] active:scale-80 cursor-pointer transition-all duration-200 rounded-sm px-3 py-1 text-center text-white "
                    >-
                    </button>

                    {/*Add Button max 5*/}
                    <button
                        onClick={onAdd}
                        className="bg-[#1c882abe] active:scale-80 cursor-pointer transition-all duration-200 rounded-sm px-3 py-1 text-center text-white ">
                        +
                    </button>
                </span>
            </span>

        </>
    )
}
export default SpecialtyGrade