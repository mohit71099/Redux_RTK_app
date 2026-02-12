import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["Photos", "Videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex gap-10 p-10">
      {tabs.map((ele, idx) => {
        return (
          <button
            key={idx}
            className={`${activeTab == ele ? "bg-blue-600" : "bg-gray-600"} transition px-5 py-2 font-bold rounded cursor-pointer active:scale-95`}
            onClick={() => dispatch(setActiveTab(ele))}
          >
            {ele}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
