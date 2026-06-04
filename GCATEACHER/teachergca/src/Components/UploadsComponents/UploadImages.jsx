import UploadedFile from "./UploadedFile";
import { FileImage } from "lucide-react";

function UploadImages() {
    return (
        <>
            <div className="w-200 min-h-110 flex flex-col gap-y-5">
                <input id="Daily" type="file" accept="image/*" alt="" className="hidden" />
                <label for="Daily" className="flex justify-center items-center w-full min-h-70 border-2 border-dashed rounded-lg border-neutral-500 hover:cursor-pointer"> <h1 className="text-md text-neutral-400 flex items-center"><FileImage className="h-10" /> Upload Photo</h1></label>

                <div className="w-full  h-80 overflow-hidden rounded-lg">
                    <div className="w-full h-80 overflow-y-scroll flex flex-col gap-y-2 no-scrollbar">
                        <UploadedFile filename="Daily_file.png" />
                        <UploadedFile filename="Daily_file.png" />
                        <UploadedFile filename="Daily_file.png" />
                        <UploadedFile filename="Daily_file.png" />
                        <UploadedFile filename="Daily_file.png" />
                        <UploadedFile filename="Daily_file.png" />
                        <UploadedFile filename="Daily_file.png" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default UploadImages