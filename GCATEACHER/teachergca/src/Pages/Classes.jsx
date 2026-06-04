import Panel from "../Components/Panel.jsx"
import ClassTab from "../Components/ClassesTab.jsx"

function Classes() {
    return (
        <>
            <div className=" flex gap-x-5">
                <Panel />
                <div className="w-full flex flex-col mt-5 mr-5">
                    <ClassTab />
                </div>
            </div>
        </>
    )
}

export default Classes