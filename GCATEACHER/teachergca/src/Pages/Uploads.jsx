
import ClassCardScroll from "../Components/GlobalComponents/ClassCardScroll.jsx";
import Panel from "../Components/Panel.jsx"
import UploadImages from "../Components/UploadsComponents/UploadImages.jsx";
import SelectStudents from "../Components/GlobalComponents/SelectStudents.jsx";
import Buttons from "../Components/GlobalComponents/Buttons.jsx";

function Uploads() {
    return (
        <>
            <div className=" bg-white flex font-[Poppins]">
                <Panel />

                <div className="p-5 flex flex-col gap-y-5">
                    <div className="p-5 flex flex-col gap-y-5 ml-5">
                        <ClassCardScroll />

                        <div className="flex ">
                            {/*Daily Activities*/}
                            <div className="flex flex-col gap-y-5 p-5">
                                <h1 className="text-md text-[#1c882a]">Daily Activities</h1>
                                <UploadImages />
                                <Buttons />
                            </div>



                            {/*Select Students*/}
                            <div className="flex flex-col gap-y-5 p-5">
                                <h1 className="text-md text-[#1c882a]">Select Students</h1>
                                <SelectStudents />
                            </div>
                        </div>


                    </div>




                </div>
            </div>
        </>
    )
}

export default Uploads