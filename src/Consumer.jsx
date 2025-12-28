import { useState,useRef } from "react";
import Component from "./component/Component";

function Consumer() {
  const [number,setNumber]=useState("");
  const [submit,setSubmit]=useState(null);
  const cacheRef=useRef({});


  const handleCal=()=>{
    if (submit===number){
      return
    }
    if(cacheRef.current[number]){
      alert("Already Exsist");
    }else{
      cacheRef.current[number]=true
    }
    setSubmit(Number(number))
  }
  return (
    <div style={{padding:"20px"}}>
      <h2>React Memo example:</h2>
      <input type="text" value={number} placeholder='Enter Number' onChange={(e)=>setNumber(e.target.value)} />
      <button onClick={handleCal} style={{marginLeft:"10px"}}>Calculate</button>
      {submit !==null && <Component number={submit}/>}
    </div>
  )
}

export default Consumer
