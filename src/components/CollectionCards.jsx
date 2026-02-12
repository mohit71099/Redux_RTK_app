import React from "react";
import { useDispatch } from "react-redux";
import { removeCollection, removeToast } from "../redux/features/collectionSlice";

const CollectionCards = ({data}) => {
    const dispatch = useDispatch();
    const removeFromCollection = (data)=>{
       dispatch(removeCollection(data));
       dispatch(removeToast());
    }
  return (
    <div className="w-[17vw] relative h-60 bg-white rounded-xl overflow-hidden">
      <a href={data.url} target="_blank" className="h-full">
        {data.type == "photos" ? (
          <img
            className="w-full h-full object-cover object-center"
            src={data.src}
            alt=""
          />
        ) : (
          ""
        )}
        {data.type == "videos" ? (
          <video
            className="w-full h-full object-cover object-center"
            autoPlay
            loop
            muted
            src={data.src}
            alt=""
          />
        ) : (
          ""
        )}
      </a>

      <div
        id="bottom"
        className=" flex justify-between items-center w-full gap-3 px-4 py-5 text-white absolute bottom-0"
      >
        <h2 className="text-sm capitalize font-semibold h-12 overflow-hidden">
          {data.title}
        </h2>
        <button
          onClick={() => removeFromCollection(data)}
          className="bg-indigo-500 text-white active:scale-95 rounded px-3 py-1 cursor-pointer font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default CollectionCards;
