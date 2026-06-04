function TotalAverage({ totalaverage }) {
    return (
        <>
            <div className="min-w-full flex flex-col gap-y-5 font-[Poppins]">
                <div className="w-full h-60 text-white bg-linear-to-tl from-[#2cf689] to-[#1c882a] rounded-2xl flex flex-col justify-center p-5 gap-y-10">
                    <span className="tracking-[5px] inline-block -mr-2 text-xl">TOTAL AVERAGE</span>
                    <span className="text-7xl">{totalaverage}</span>
                </div>
                <textarea className="resize-none border border-neutral-400 p-2 h-30 text-sm outline-0 rounded-lg" name="" id="" placeholder="Remarks"></textarea>
                <div className="flex flex-col h-40 gap-y-2">
                    <button className="w-full cursor-pointer active:scale-90 duration-300 ease-in-out transition-all rounded-lg bg-[#1c882af5] h-15 text-white">Post</button>
                    <button className="w-full cursor-pointer active:scale-90 duration-300 ease-in-out transition-all rounded-lg bg-[#1c882abe] h-15 text-white">Save Changes</button>
                    <button className="w-full cursor-pointer active:scale-90 duration-300 ease-in-out transition-all rounded-lg bg-white border border-[#1c882ace] text-[#1c882ace] h-15">Cancel</button>
                </div>

            </div>
        </>
    )
}

export default TotalAverage