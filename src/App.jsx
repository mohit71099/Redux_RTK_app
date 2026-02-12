import React from "react";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPages from "./pages/CollectionPages";
import NavBar from "./components/NavBar";
  import { ToastContainer } from 'react-toastify';
const App = () => {
  return (
    <div className=" w-h-full text-white bg-(--c1)">
      <NavBar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/collection'  element={<CollectionPages/>} />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
