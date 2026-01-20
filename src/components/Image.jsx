import React, { useRef, useState,useEffect} from "react";
import { MdDelete } from "react-icons/md";

function Image({ id, data = {}, onChange ,removeBlock}) {

  const [openPanel, setOpenPanel] = useState(false);
  const hiddenFileInputRef = useRef();
  const [loading, setLoading] = useState(false);
  const [LoadingText, setLoadingText] = useState("");
  const [localImageUploadUrl, setLocalImageUploadUrl] = useState("#");
  const [fileInfo, setFileInfo] = useState({ name: "", type: "", size: "", resolution: "", aspectRatio: "" })
  const [deleteiIcon,setDeleteiIcon]=useState(true);

  useEffect(()=>{
    if(id==4){
      setDeleteiIcon(false)
    }
  });
  const updateField = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    const newData = {
      ...data,
      [name]: value,
    };
    onChange(id, newData);
  };
  const fileTypes = ["image/png", "image/jpg", "image/jpeg", "image/webp"]
  const handleFile = (e) => {
    /** @type {{file:File}} */
    const file = e.target.files[0];
    if (!file) return;
    if (!fileTypes.includes(file.type.toLowerCase())) {
      alert("Unsupported file format. Please upload PNG,JPG,JPEG,WEBP.");
      return;
    }



    const url = URL.createObjectURL(file);
    setOpenPanel(true);
    setLocalImageUploadUrl(url);
    setFileInfo({ ...fileInfo, name: file.name, size: `${parseInt(file.size / 1024)}kb`, type: file.type });

  };

  const uploadImageToCloud = () => {
    setOpenPanel(false);
    const url = 'https://images.moneycontrol.com/static-mcnews/2025/02/20250205112545_englodi.png?impolicy=website&width=770&height=431'
    onChange(id, {
      ...data,
      url: url
    });
  }

  const imageLoad = (e) => {
    let imgAspectRatio = getAspectRatio(e.target.naturalWidth, e.target.naturalHeight);
    setFileInfo({ ...fileInfo, resolution: `${e.target.naturalWidth}x${e.target.naturalHeight}`, aspectRatio: imgAspectRatio });
  }

  const triggerFileInput = (e) => {
    hiddenFileInputRef.current.click();

  }

  function getAspectRatio(width, height) {
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

    const divisor = gcd(width, height);
    return `${width / divisor}:${height / divisor}`;
  }


  return (
    <div className="relative">
      {!data.url && (<div className="bg-[#e2e2e5] my-4 h-[400px] flex justify-center items-center">
        <div className="mx-5">
          <button
            onClick={() => triggerFileInput()}
            className="border border-black rounded py-2 px-5"
          >
            Upload from local
          </button>
          <input type="file" name="hero-image" ref={hiddenFileInputRef} className="hidden" onChange={handleFile} />
        </div>

        <div className="mx-5">
          <button className="border border-black rounded py-2 px-5">
            Select from gallery
          </button>
        </div>
      </div>)}
      {data.url &&
        <div className="w-full bg-[#f1f1f4] py-4">
          <div className="mb-4">

            <img
              src={data.url}
              alt=""
              className="w-[90%] m-auto object-cover rounded"
            />
          </div>
          <div className="flex flex-col w-[90%] m-auto">
            <label htmlFor="caption" className="my-2 text-sm font-semibold uppercase">Caption</label>
            <input type="text" value={data.caption} id="caption" className="outline-none border-l-2 border-black pl-2" onChange={updateField} name="caption"/>
          </div>
          <div className="flex flex-col w-[90%] m-auto">
            <label htmlFor="alt-text" className="my-2 text-sm font-semibold uppercase">Alternative Text</label>
            <input type="text"  value={data.alt_text} id="alt-text" className="outline-none border-l-2 border-black pl-2" onChange={updateField} name="alt_text"/>
          </div>
        </div>}

      <div
        className={`
          fixed top-0 right-0 h-full w-[640px] bg-[#ebe9e9] shadow-xl p-4 z-50
          transform transition-transform duration-300 ease-in-out
          ${openPanel ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <button
          className="absolute top-4 right-4 text-xl"
          onClick={() => setOpenPanel(false)}
        >
          ✕
        </button>

        <div className="mt-10 space-y-6">

          <div>
            <div className="w-[80%] my-5 mx-auto">
              <img src={localImageUploadUrl} alt="" className="w-full" onLoad={imageLoad} />
            </div>
            <div className="flex justify-around">
              <button
                onClick={() => uploadImageToCloud()}
                className="border border-black rounded py-2 px-5"
              >Upload</button>
              <button
                onClick={() => triggerFileInput()}
                className="border border-black rounded py-2 px-5"
              >Choose other</button>
            </div>

          </div>

          <div className="flex flex-col px-10">
            <label className="text-xl font-semibold">File Information</label>
            <label>File Name : <span className="font-medium">{fileInfo.name}</span></label>
            <label>File Size : <span className="font-medium">{fileInfo.size}</span></label>
            <label>File Type : <span className="font-medium">{fileInfo.type}</span></label>
            <label>File Resolution : <span className="font-medium">{fileInfo.resolution}</span></label>
            <label>Aspect Ratio : <span className="font-medium">{fileInfo.aspectRatio}</span></label>

          </div>

        </div>
      </div>

          {deleteiIcon && <div className="absolute bottom-0 right-[-40px] cursor-pointer" onClick={(e)=>removeBlock(id)}>
                              <MdDelete size={25}/>
          </div>}

    </div>
  );
}

export default Image;
