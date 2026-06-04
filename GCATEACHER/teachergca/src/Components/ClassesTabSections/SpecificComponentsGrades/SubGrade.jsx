import { Star } from "lucide-react"
// import { useState } from "react"


function SubGrade({ subGradeNiche, subGrade, onLess, onAdd }) {

    /*
    const [subGrade, setSubGrade] = useState(0);

    function onLess() {
        setSubGrade((prevSubGrade) => Math.max(prevSubGrade - 1, 0))
    }

    function onAdd() {
        setSubGrade((prevSubGrade) => Math.min(prevSubGrade + 1, 5))
    }
    */



    return (
        <>
            <div className="w-full min-h-15 flex justify-between items-center px-5 text-sm">
                <span className="text-neutral-700">{subGradeNiche}</span>
                <span className="flex gap-x-1 items-center">
                    {/*grades*/}
                    <span className="flex gap-x-2 items-center">
                        <Star className={`w-5 ${subGrade > 0
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-400"
                            }`} />
                        <span className="w-5 text-neutral-700">{subGrade}</span>
                    </span>

                    {/*buttons*/}
                    <span className="flex gap-x-1 text-white">
                        <button onClick={onLess}
                            className="w-7 h-7 bg-[#ef4136be] rounded active:scale-90 duration-100 cursor-pointer ">-</button>
                        <button onClick={onAdd}
                            className="w-7 h-7 bg-[#1c882abe] rounded active:scale-90 duration-100 cursor-pointer ">+</button>
                    </span>
                </span>

            </div>
        </>
    )
}

export default SubGrade