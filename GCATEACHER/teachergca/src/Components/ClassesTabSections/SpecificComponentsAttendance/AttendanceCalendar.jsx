import { useState } from "react";

function AttendanceCalendar() {

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [attendance, setAttendance] = useState({});

    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);

    const totalDays = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();

    const monthString = currentDate.toLocaleString("default", { month: "long" });

    const formatDate = (date) => date.toISOString().split("T")[0];

    const handleDateClick = (date) => {
        setSelectedDate(date);
    };

    const dates = [];

    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();

    for (let i = firstDayIndex; i > 0; i--) {
        const day = prevMonthLastDay - i + 1;

        dates.push(
            <div key={`prev-${i}`} className="text-gray-400 text-center p-2 opacity-50">
                {day}
            </div>
        );
    }

    for (let i = 1; i <= totalDays; i++) {
        const date = new Date(currentYear, currentMonth, i);
        const key = formatDate(date);

        const isSelected =
            selectedDate &&
            date.toDateString() === selectedDate.toDateString();


        const isSunday = date.getDay() === 0;



        dates.push(
            <div key={i} onClick={() => handleDateClick(date)}
                className={`text-center p-2 rounded cursor-pointer
                ${isSunday ? "text-[#ef4136]" : ""}
                ${isSelected ? "bg-[#1c882aa1] text-white transition-all" : ""}`}>
                {i}
            </div>
        );
    }

    const totalCells = dates.length;
    const remaining = 42 - totalCells;

    for (let i = 1; i <= remaining; i++) {
        dates.push(
            <div
                key={`next-${i}`}
                className="text-gray-400 text-center p-2 opacity-50"
            >
                {i}
            </div>
        );
    }

    return (
        <>
            <div className="min-w-50 flex flex-col gap-y-5 ">
                {/*Year*/}
                <div className="w-full text-xl flex justify-around items-center">

                    <button onClick={() => setCurrentDate(new Date(currentYear - 1, currentMonth))}
                        className="bg-[#1c882abe] hover:bg-[#1c882aa1] active:scale-90 cursor-pointer duration-400 transition-all p-2 text-white px-4.5 rounded-[50%]">
                        {"<"}
                    </button>

                    <span className="text-[#1c882a]">{currentYear}</span>

                    <button onClick={() => setCurrentDate(new Date(currentYear + 1, currentMonth))}
                        className="bg-[#1c882abe] hover:bg-[#1c882aa1] active:scale-90 cursor-pointer duration-400 transition-all p-2 text-white px-4.5 rounded-[50%]">
                        {">"}
                    </button>
                </div>

                {/*Calendar*/}
                <div className="border border-neutral-400 gap-y-2 flex flex-col w-full h-90 rounded-2xl p-2">
                    {/*Month*/}
                    <div className="w-full text-md flex justify-around items-center ">
                        <button onClick={() => setCurrentDate(new Date(currentYear, currentMonth - 1))}
                            className="active:scale-90 cursor-pointer duration-150 transition-all p-2 text-[#1c882a] px-4.5 rounded-[50%]">
                            {"<"}
                        </button>

                        <span className="text-[#1c882a]">{monthString}</span>

                        <button onClick={() => setCurrentDate(new Date(currentYear, currentMonth + 1))}
                            className="active:scale-90 cursor-pointer duration-150 transition-all p-2 text-[#1c882a] px-4.5 rounded-[50%]">
                            {">"}
                        </button>
                    </div>

                    {/*Days*/}
                    <div className="grid grid-cols-7 text-center">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
                            <div
                                key={d}
                                className={d === "Sun" ? "text-[#ef4136be]" : ""}
                            >
                                {d}
                            </div>
                        ))}
                    </div>

                    {/*Dates*/}
                    <div className="grid grid-cols-7 gap-1">
                        {dates}
                    </div>
                </div>
            </div>
        </>
    )
}

export default AttendanceCalendar