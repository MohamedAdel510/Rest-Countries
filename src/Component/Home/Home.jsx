import React, { useState, useEffect } from "react";
import styles from "./Home.module.css";
import Country from "./../Country/Country";
import axios from "axios";
import Loading from "./../Loading/Loading";
import { useForm } from "react-hook-form";
import Search from './../Search/Search';

export default function Home() {
  const [allCountries, setAllCounties] = useState(null);
  const [FilterdCountries, setFilterdCountries] = useState(null);
  const [searchResult, setSearchResult] = useState(null);
  
  // const [Filter, setFilter] = useState(null);


  function getAllCountries() {
    axios
      .get(
        "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region"
      )
      .then((response) => {
        setAllCounties(response.data);
      })
      .catch((response) => {
        console.log("Error fetching countries:", response.message);
      });
  }
  
  function search(value) {
    let res = [];
    if(value != ""){
      res =  FilterdCountries ? FilterdCountries.filter((country) => country.name.common.toLowerCase().includes(value.toLowerCase())) :
       allCountries.filter((country) => country.name.common.toLowerCase().includes(value.toLowerCase()));

      setSearchResult(res);
      // console.log(value, res);
      
    }else{
      setSearchResult(null);
    }
    
  }


  function filter(value) {

    let res = [];
    if(value != "All"){
      //region

      //searchResult ? searchResult.filter((country) => country.region.toLowerCase().includes(value.toLowerCase())) :
      
      res = allCountries.filter((country) => country.region.toLowerCase().includes(value.toLowerCase()));
      setFilterdCountries(res);
      setSearchResult(res);
      // console.log(value, res);
      
    }
    else {
      
      setSearchResult(null);
      // console.log(value, FilterdCountries);
    }
    
  }


  

  useEffect(() => {
    getAllCountries();
  }, []);

  

  return (
    <>
      <div className="container w-11/12 mx-auto py-14 ">
        <form className=" flex gap-5 flex-wrap items-center mt-12 justify-between">
          <div className="relative w-full md:w-1/3 ">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                />
              </svg>
            </div>
            <input
              
              onChange={(e) => {search(e.target.value)}}
              type="search"
              id="default-search"
              className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Search for country..."
              required
            />
          </div>

          <select
            onChange={ (e) => { filter(e.target.value) }  }
            id="small"
            className="block w-52 p-2 mb-6 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          >
            <option disabled selected >--Filter by country--</option>
            <option value="All">All</option> 
            <option value="Asia">Asia</option>
            <option value="Africa">Africa</option>
            <option value="Europe">Europe</option>
            <option value="Americas">Americas</option>
            <option value="Oceania">Australia</option>
       
          </select>
        </form>
        
        <div className="grid sm:grid-cols-2  lg:grid-cols-4 gap-5 mt-9">
          
          {searchResult? <Search  searchResult = {searchResult} /> : allCountries?.map((country, indx) => <Country key={indx} props={country} />) }

        </div>
      </div>
    </>
  );
}
;
