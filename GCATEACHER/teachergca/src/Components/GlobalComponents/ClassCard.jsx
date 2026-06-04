import { useState } from "react";

function ClassCard({ section, schedule, students }) {
    const [Selected, isSelected] = useState(false);

    return (
        <>
            <div onClick={() => isSelected(!Selected)}
                className={`w-75 min-w-75 h-40 transition-all duration-400 border border-[#1c882a] ease-in-out cursor-pointer text-[#1c882a] hover:shadow-md hover:bg-[#1c882abe] ml-5 rounded-2xl flex flex-col hover:text-white gap-y-8 font-[Poppins] p-3
                ${Selected
                        ? "scale-105 shadow-md bg-[#1c882abe] text-white border-none"
                        : ""}`}>
                <h1 className=" text-sm">{section}</h1>
                <div className="flex gap-5 h-20 justify-center">
                    <div className="flex flex-col gap-y-3 justify-center ">
                        <h1 className="text-sm">Schedule</h1>
                        <h1 className="text-sm">{schedule}</h1>
                    </div>
                    <div className="h-full w-px bg-gray-300"></div>
                    <div className="flex flex-col gap-y-3 justify-center">
                        <h1 className="text-sm">Students</h1>
                        <h1 className="text-sm text-">{students}</h1>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ClassCard;
