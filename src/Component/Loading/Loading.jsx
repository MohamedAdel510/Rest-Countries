import React, {CSSProperties} from 'react'
import styles from './Loading.module.css'
import { BounceLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className='absolute z-50 inset-0 flex justify-center items-center' >
      <BounceLoader color="#1c262e"/>
    </div>
  )
}
