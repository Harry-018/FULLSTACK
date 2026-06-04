import { FileImage, CircleX } from "lucide-react";

function UploadedFile({ filename }) {
    return (
        <>
            <div className="flex p-5 justify-between text-white items-center font-[Poppins] w-full min-h-15 bg-[#1c882aae] rounded-lg">
                <span className="flex">
                    <FileImage className="h-5" />
                    <h1>{filename}</h1>
                </span>
                <CircleX />

            </div>
        </>
    )
}

export default UploadedFile