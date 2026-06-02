import { useState } from "react";

// usestate intilization is must be in the function body of the component and it should be called in the same order in every render
const Obj=()=>{
    const[obj,newObj]=useState({name:"john",age:30});
    const btnClick=()=>{
        //first destructure thwe obj

        let objnew={...obj};
        objnew.name="michael";
           objnew.age=40;
        newObj(objnew);

    }
    return (
        <>
        <h1>{obj.name}</h1>
        <p>{obj.age}</p>
        <button  className="bg-blue-500 hover:bg-blue-700 text-black font-bold py-2 px-4 rounded" onClick={btnClick}>
          Update
        </button>
        </>
    )
}
export default Obj;