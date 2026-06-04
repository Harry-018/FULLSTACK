import ClassCardScroll from "../GlobalComponents/ClassCardScroll.jsx";
import SelectStudents from "../GlobalComponents/SelectStudents.jsx";
import MainGrade from "./SpecificComponentsGrades/MainGrade.jsx";
import TotalAverage from "./SpecificComponentsGrades/TotalAverage.jsx";

import { useState } from "react";

function GradesTab() {

    //data na il-lift: subGrade, MainGrade

    // soo dalawa array natin dito, yung "mainSubjects" & "niche"
    const [mainSubjects, setMainSubjects] = useState([
        { id: 1, name: "Reading And Writing", niche: ["English Reading", "Tagalog Reading", "Cursive Writing", "hehehe"] },
        { id: 2, name: "Communication", niche: ["Pronounciation", "Fluency", "Confidence"] },
        { id: 3, name: "Socializing", niche: ["Helpfulness", "Companionship", "Kindness"] },
        { id: 4, name: "Participation", niche: ["Activeness", "Sportsmanship", "Recitation"] },
    ]);




    const [subGrade, setSubGrade] = useState({}); // for storing grades

    function onLess(key) { // for Subtract Star
        setSubGrade((prev) => ({
            ...prev,
            [key]: Math.max((prev[key] || 0) - 1, 0)
        }));
    }

    function onAdd(key) { // for Add Star
        setSubGrade((prev) => ({
            ...prev,
            [key]: Math.min((prev[key] || 0) + 1, 5)
        }));
    }

    const allGrades = Object.values(subGrade);

    const totalAverage =
        allGrades.length > 0
            ? (
                allGrades.reduce((total, value) => total + value, 0) /
                allGrades.length
            ).toFixed(2)
            : "0.00";


    return (
        <>
            <div className="p-5 flex flex-col gap-y-20">
                <ClassCardScroll />
                <div className="flex gap-x-20">
                    {/*Select Students*/}
                    <div className=" flex flex-col gap-y-5">
                        <h1 className="text-lg text-[#1c882a]">Select Students</h1>
                        <span className="w-full px-5">
                            <SelectStudents />
                        </span>
                    </div>

                    {/*Performance*/}
                    <div className=" flex flex-col min-w-240 gap-y-10 ">
                        <h1 className="text-lg text-[#1c882a]">Performance</h1>

                        <div className="flex gap-x-10">
                            <div className="w-120 flex flex-col gap-y-10">

                                {/*Week Quarter*/}
                                <div className="w-full h-full flex font-[Poppins] text-[#1c882a] justify-around p-2">
                                    {/*Week*/}
                                    <div className="flex flex-col items-center gap-y-5 ">
                                        <span className="text-lg tracking-[5px] inline-block -mr-2">WEEK</span>
                                        <div className="flex text-2xl gap-x-10">
                                            <button>{"<"}</button>
                                            <h1 className="">1</h1>
                                            <button>{">"}</button>
                                        </div>
                                    </div>

                                    {/*Quarter*/}
                                    <div className="flex flex-col items-center gap-y-5">
                                        <span className="text-lg tracking-[5px] inline-block -mr-1">QUARTER</span>
                                        <div className="flex text-2xl gap-x-10">
                                            <button>{"<"}</button>
                                            <h1 className="">1</h1>
                                            <button>{">"}</button>
                                        </div>

                                    </div>
                                </div>

                                <div className="w-full flex flex-col min-h-125 overflow-hidden">
                                    <div className="w-full flex flex-col h-125 overflow-y-auto no-scrollbar">

                                        {mainSubjects.map((mainSubjects) => {
                                            const grades = Object.entries(subGrade)
                                                .filter(([key]) => key.startsWith(`${mainSubjects.id}-`))
                                                .map(([, value]) => value);

                                            const totalMainGrade =
                                                grades.length > 0
                                                    ? (
                                                        grades.reduce((total, value) => total + value, 0)
                                                        / grades.length
                                                    ).toFixed(1)
                                                    : "0.0";
                                            return (
                                                <MainGrade
                                                    key={mainSubjects.id}
                                                    mainGradeSubject={mainSubjects.name} // name of every major subjects ex.(Reading and Writing, Communication )
                                                    mainGrade={totalMainGrade} // value of every major subjects 
                                                    subGradeNiche={mainSubjects.niche} // name of every minor subjects ex.(Tagalog Reading, English Reading)
                                                    subGrade={subGrade} // value of every minor subjects 
                                                    subGradeId={mainSubjects.id}


                                                    onAdd={onAdd} // add value to minor subjects
                                                    onLess={onLess} // subtract value to minor subjects
                                                />)
                                        })}

                                    </div>
                                </div>
                            </div>
                            {/*Total Stars*/}
                            <div className="w-100">
                                <TotalAverage totalaverage={totalAverage} />
                            </div>


                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}
export default GradesTab