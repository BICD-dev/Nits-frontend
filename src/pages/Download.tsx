import { DownloadIcon } from "lucide-react";

const Download = () => {
    return ( 
        <div className="py-[10rem] px-4 md:px-10">
            <div className="">
                <h1>Download Nits</h1>
                <button className="shadow-lg cursor-pointer px-4 py-2 flex gap-2 items-center justify-center rounded-md bg-black text-white">Download Now {" "} <DownloadIcon className="size-4 text-white"/> </button>

            </div>
        </div>
     );
}
 
export default Download;