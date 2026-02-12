import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";
const NavBar = () => {
  const dispatch = useDispatch();
  return (
    <div>
      <div className="flex justify-between items-center py-4 px-10 bg-gray-800">
        <Link to="/">
          <h2 className="font-medium text-2xl">MediaSearch</h2>
        </Link>

        <div className="flex items-center gap-5">
          <Link
            className="cursor-pointer text-base font-medium bg-(--c4) text-(--c1) rounded px-4 py-2 active:scale-95"
            to="/"
            onClick={() => {
              dispatch(setQuery(""));
            }}
          >
            Search
          </Link>
          <Link
            className="cursor-pointer text-base font-medium bg-(--c4) text-(--c1) rounded px-4 py-2 active:scale"
            to="/collection"
          >
            Collection
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
