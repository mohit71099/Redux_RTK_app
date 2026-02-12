import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CollectionCards from "../components/CollectionCards";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPages = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.collection);
  return (
    <div className="overflow-auto py-6 px-10">
      {items.length > 0 ? (
        <div className="flex justify-between mb-6">
          <h2 className="text-2xl font-medium ">Your Collection</h2>
          <button
            onClick={() => dispatch(clearCollection())}
            className="bg-red-600 active:scale-95 cursor-pointer transition px-5 py-2 text-base font-medium rounded"
          >
            Clear Collection
          </button>
        </div>
      ) : (
        <h2 className="text-2xl font-medium text-center ">Your Collection is Empty</h2>
      )}

      <div className="flex flex-wrap justify-start gap-6 ">
        {items.map((item, idx) => {
          return <CollectionCards key={idx} data={item} />;
        })}
      </div>
    </div>
  );
};

export default CollectionPages;
