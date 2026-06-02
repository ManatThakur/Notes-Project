import { useState} from "react";

 
const Btn=()=>{
const [num , setNum]=useState(10)
const btnClick=()=>{

    setNum(num+1);
 }
    return(
        <>
        
        <h1>{num}</h1>

        
        <button className="bg-blue-500 hover:bg-blue-700 text-black font-bold py-2 px-4 rounded" onClick={btnClick}>CLICK</button>
        
        </>
    )

}
export default Btn;