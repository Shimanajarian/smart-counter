import React, { useEffect, useState } from "react";
import useLocalStorage from "../utils/useLocalStorage";
import { CiBrightnessDown } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
const Counter = () => {
const [count,setCount]=useLocalStorage('count',0)
const [theme,setTheme]=useLocalStorage('theme','light')
const [seconds,setSeconds]=useState(10)

const increment=()=>setCount((c)=>c + 1)
const decrement=()=> setCount((c)=>c - 1)
const reset=()=> setCount(0)
const toggleTheme=()=>setTheme((t)=>t==='light'?'dark' :'light')

useEffect(()=>{
document.body.dataset.theme=theme


},[theme])

useEffect(()=>{
const id=()=>{
    setInterval(()=>{
        setSeconds((prev)=>{
            if(prev===1){
                setCount(0)
                return 10 
            }
return prev - 1
        })
        
    },1000)
}


return id

},[setCount])



  return (
    <div className={`container ${theme}`}>




<button className="icon-theme" onClick={toggleTheme}  style={{backgroundColor:theme=== 'dark'? 'white':'black',color:theme==='dark'? 'black':'white' }} >
{theme=== 'light'? <CiBrightnessDown fontSize={"25px"} /> :<CiDark fontSize={"25px"} />}
</button>
<div className="timer" 
>
    {seconds}
</div>
<div className="counter">
<h1>Count : {count}</h1>
<div className="control-count" >
    <button  style={{backgroundColor:theme=== 'dark'? 'white':'black',color:theme==='dark'? 'black':'white' }} onClick={increment}>+</button>
    <button  style={{backgroundColor:theme=== 'dark'? 'white':'black',color:theme==='dark'? 'black':'white' }} onClick={reset}>reset</button>
    <button  style={{backgroundColor:theme=== 'dark'? 'white':'black',color:theme==='dark'? 'black':'white'}} onClick={decrement}>-</button>
</div>

</div>

     
    </div>
  );
};

export default Counter;


