function Buttons() {
    return (
        <>
            <div className="flex gap-x-5 text-sm flex-row-reverse">
                <button className="w-50 h-10 active:scale-90 cursor-pointer duration-100 rounded-md text-white bg-[#1c882af5]">Post</button>
                <button className="w-50 h-10 active:scale-90 cursor-pointer duration-100 rounded-md text-white bg-[#1c882abe]">Save Changes</button>
                <button className="w-50 h-10 active:scale-90 cursor-pointer duration-100 border rounded-md bg-white">Cancel</button>

            </div>
        </>
    )
}

export default Buttons