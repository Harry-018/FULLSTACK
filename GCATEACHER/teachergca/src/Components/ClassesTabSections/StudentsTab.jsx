import ClassCardScroll from "../GlobalComponents/ClassCardScroll.jsx";
import StudentsList from "./SpecificComponentsStudents/StudentsList.jsx";

function StudentsTab() {

    return (
        <>
            <div className="p-5 flex flex-col gap-y-20">
                {/*Class */}
                <ClassCardScroll />

                {/** Students List */}
                <div className="w-full px-10">
                    <StudentsList />
                </div>

            </div>
        </>
    )
}
export default StudentsTab