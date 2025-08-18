import React from 'react'
import styles from './CountryDetails.module.css'
import { Link, useParams } from 'react-router-dom';
import { IoIosArrowBack } from "react-icons/io";
import flag from '../../images/flag.png'
import { useEffect, useState } from 'react';
import axios from 'axios';
import Loading from '../Loading/Loading';

export default function CountryDetails() {
  
  const [Country, setCountry] = useState([]);

  const{name} = useParams();
  
  function getCountry(){
    axios.get(`https://restcountries.com/v3.1/name/${name}`)
    .then( (response) => {
        
        setCountry(response.data);
        
    }).catch( (response) => {
      console.log('Error Message: ' ,response.message);
      
    });
  }
  
  useEffect(() => {
    
    getCountry();

  },[]);

  const [ countObj ] = Country;
  

  return (

    <>
    {Country.length != 0 ? 
      <div className="w-11/12 mx-auto py-14 ">
      <Link to='/' className='flex items-center bg-white shadow-lg dark:bg-[#1c262e] w-fit px-5 rounded-lg shadow-lg mt-10'>
        <IoIosArrowBack /> <span>Back</span>
      </Link>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 mt-14 gap-14">

        <figure className=''>
          <img src={countObj.flags.png} alt="country"  className='w-full'/>
        </figure>

        <div className=" grid grid-cols-12 gap-5">
          <h2 className='col-span-12 text-2xl font-bold '>{countObj.name.common}</h2>

          <div className=" col-span-12 md:col-span-6 ">
            <h6 className='font-medium'>Native Name: <span className='font-normal'>{countObj.name.common}</span> </h6>
            <h6 className='font-medium'>Population: <span className='font-normal'>{countObj.population}</span> </h6>
            <h6 className='font-medium'>Region: <span className='font-normal'>{countObj.region}</span> </h6>
            <h6 className='font-medium'>Sub Region: <span className='font-normal'>{countObj.subregion}</span> </h6>
            <h6 className='font-medium'>Capiteal: <span className='font-normal'>{countObj.capital}</span> </h6>
          </div>

          <div className=" col-span-12 md:col-span-6 ">
            <h6 className='font-medium'>Top Level Domain: <span className='font-normal'>{countObj.tld}</span></h6>
            <h6 className='font-medium'>Timezones: <span className='font-normal'>{countObj.timezones}</span></h6>
            {/* <h6 className='font-medium'>Languages: <span className='font-normal'>{countObj.languages.ara}</span></h6> */}
          </div>

          <div className="col-span-12 md:flex">
            <h3 className='font-medium te'>Border Countries: </h3>
            {countObj.borders?.map(( bord, indx) => <span key={indx} className='mx-1.5' >{bord}</span>)}
          </div>
          
        </div>

      </div>


    </div> : <Loading/>  }
    </>

  
  )
}
