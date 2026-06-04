import ClassCardScroll from "../GlobalComponents/ClassCardScroll.jsx";
import AttendanceCalendar from "./SpecificComponentsAttendance/AttendanceCalendar.jsx";
import StudentAttendance from "./SpecificComponentsAttendance/StudentAttendance.jsx";
import Buttons from "../GlobalComponents/Buttons.jsx";

function AttendanceTab() {
    return (
        <>
            <div className="p-5 flex flex-col gap-y-20">
                <ClassCardScroll />
                <div className="px-5 flex flex-col gap-y-5">

                    <div className="flex gap-x-10">
                        <div className="flex flex-col gap-y-5 h-130">
                            <h1 className="text-lg text-[#1c882a]">Select Date</h1>
                            <div className="w-120 h-full">
                                <AttendanceCalendar />
                            </div>
                            <div className="flex flex-col">

                            </div>


                        </div>


                        <div className="flex flex-col gap-y-5">
                            <h1 className="text-lg text-[#1c882a]">Attendance</h1>
                            <div className="w-180 h-full">
                                <StudentAttendance />
                            </div>
                        </div>

                    </div>





                </div>
            </div>

        </>
    )
}
export default AttendanceTab