import React from 'react'
import styles from './Search.module.css'
import Country from './../Country/Country';

export default function Search({searchResult}) {
  [].length
  return (
    <>
    {searchResult.length != 0 ? searchResult.map((country, indx) => <Country key={indx} props={country}/>) : <h5>Not exist!</h5>}
    </>
  )
}
