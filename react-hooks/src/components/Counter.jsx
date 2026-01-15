import React from 'react'
import { useState,useEffect } from 'react'


const Counter = () => {
    const [count,setCount]= useState(0);
    useEffect(()=>{
      console.log("component mounted or updated");
    },[count]);
  return (
    <div>
        <h2>Count:{count}</h2>
        <button onClick={()=> setCount(count+1)}>Increment</button>
        <button onClick={()=> setCount(count-1)}>Decrement</button>
    </div>
  )
}

export default Counter