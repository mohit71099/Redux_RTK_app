import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };
  return (
    <div>
      <form
        onSubmit={(e) => handleSubmit(e)}
        className=" flex p-10 gap-10 bg-(--c2)"
      >
        <input
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border-2 w-full outline-none rounded px-4 py-2  "
          type="text"
          placeholder="Search Anything....."
        />
        <button
          type="submit"
          className="border-2 outline-none rounded px-4 py-2 cursor-pointer active:scale-95 w-min"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
