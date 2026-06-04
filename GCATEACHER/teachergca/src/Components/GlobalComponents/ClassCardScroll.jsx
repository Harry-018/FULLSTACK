import ClassCard from "./ClassCard.jsx"

function ClassCardScroll() {
    return (
        <>
            {/* */}
            <div className="px-5 flex flex-col gap-y-5">
                <h1 className="text-md text-[#1c882a]">Class</h1>
                <div className=" overflow-hidden w-full">
                    <div className="min-h-45 no-scrollbar flex overflow-x-auto w-380 items-center ">
                        <ClassCard section="Sampaguita" schedule="8:00am - 12:00pm" students={40} />
                        <ClassCard section="Gumamela" schedule="8:00am - 12:00pm" students={40} />
                        <ClassCard section="Sunflower" schedule="8:00am - 12:00pm" students={40} />
                        <ClassCard section="Daisy" schedule="8:00am - 12:00pm" students={40} />
                        <ClassCard section="Tulips" schedule="8:00am - 12:00pm" students={40} />
                    </div>
                </div>

            </div>

        </>
    )
}

export default ClassCardScroll