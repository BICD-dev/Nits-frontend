import { DownloadIcon } from "lucide-react";

const Download = () => {
    return ( 
        <div className="py-[10rem] px-4 md:px-10">
            <div className="">
                <button>Download Now <DownloadIcon className="size-4 text-white"/> </button>
            </div>
        </div>
     );
}
 
export default Download;