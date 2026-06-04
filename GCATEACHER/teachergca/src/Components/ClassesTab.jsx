import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import StudentsTab from "./ClassesTabSections/StudentsTab.jsx";
import AttendanceTab from "./ClassesTabSections/AttendanceTab.jsx"
import GradesTab from "./ClassesTabSections/GradesTab.jsx";

function ClassTab() {
    return (
        <>
            <Tabs className="w-full bg-white  font-[Poppins]">
                <TabList className="w-full flex gap-x-10 h-20 p-5">
                    <Tab className="text-sm text-[#1c882a] cursor-pointer" selectedClassName="underline decoration-3 underline-offset-15">Students</Tab>
                    <Tab className="text-sm text-[#1c882a] cursor-pointer" selectedClassName="underline decoration-3 underline-offset-15">Attendance</Tab>
                    <Tab className="text-sm text-[#1c882a] cursor-pointer" selectedClassName="underline decoration-3 underline-offset-15">Grades</Tab>
                </TabList>

                <TabPanel>
                    <StudentsTab />
                </TabPanel>

                <TabPanel>
                    <AttendanceTab />
                </TabPanel>

                <TabPanel>
                    <GradesTab />
                </TabPanel>

            </Tabs>
        </>
    )
}

export default ClassTab