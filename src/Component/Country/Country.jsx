import React from 'react'
import styles from './Country.module.css'
import flag from '../../images/flag.png'
import { Link } from 'react-router-dom';

export default function Country({ props }) {

  const {flags, name, capital, region, population} = props;

  return (
    <div className='rounded-lg shadow-lg overflow-hidden bg-white dark:bg-[#1c262e] pb-5 cursor-pointer'>
      <Link to={`/countryDetails/${name.common}`} >
      <img src={flags.png} alt={flags.alt} className='w-full h-52' />
      <div className="p-5">
        <h2 className='text-xl font-bold my-2.5'>{name.common}</h2>
        <h4 className='font-bold '>Population: <span className='font-normal'>{population}</span> </h4>
        <h4 className='font-bold '>Region: <span className='font-normal'> {region}</span> </h4>
        <h4 className='font-bold '>Capital: <span className='font-normal'>{capital[0]}</span> </h4>
      </div>
      </Link>
    </div>
  )
}
