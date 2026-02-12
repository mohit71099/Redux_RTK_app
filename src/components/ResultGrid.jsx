/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import { fetchPhotos, fetchVideos } from "../Api/mediaApi";
import {
  setActiveTab,
  setLoading,
  setError,
  setResults,
  clearResults,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const { query, activeTab, results, loading, error } = useSelector(
    (state) => state.search,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      if (!query) return;
      try {
        dispatch(setLoading());
        let data = [];
        if (activeTab == "Photos") {
          let response = await fetchPhotos(query);
          data = response.map((item) => ({
            id: item.id,
            type: "photos",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
            url:item.links.html
          }));
        }
        if (activeTab == "Videos") {
          let response = await fetchVideos(query);
          data = response.map((item) => ({
            id: item.id,
            type: "videos",
            title: item.user.name,
            thumbnail: item.image,
            src: item.video_files[0].link,
            url:item.url
          }));
        }
        
        dispatch(setResults(data));
      } catch (error) {
        dispatch(setError(error));
      }
    };
    getData();
  }, [query, activeTab, dispatch]);

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading....</h1>;

  return (
    <div className="flex flex-wrap justify-between gap-6 overflow-auto py-6 px-10">
      {results.map((item, index) => {
        return (
          <div key={index}>
             <ResultCard data={item} />
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;
