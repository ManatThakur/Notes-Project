import React, { useState } from "react";
const Page=()=>{
 
const [heading,setHeading]=useState("");
const [description,setDescription]=useState("");
const [notes,setNotes]=useState([]);
const saveNote=(e)=>{
     e.preventDefault();
     console.log(heading,description);
      const notesAll=[...notes];
     notesAll.push({heading:heading,description:description});
     setNotes(notesAll);
     setHeading("");
     setDescription("");
}
const HeadingChange=(e)=>{
     setHeading(e.target.value);
     
}
const DescriptionChange=(e)=>{
     setDescription(e.target.value);
     
}
const deleteNote=(index)=>{
     const notesAll=[...notes];
     notesAll.splice(index,1);

        
     setNotes(notesAll);
     

}

return (
<>
<div>
<div class="absolute top-10 right-10 text-6xl animate-bounce">
  😎📚
</div>
<div class="absolute top-10 left-10 text-6xl animate-bounce">
     📝✨
</div>
<h1 className="text-3xl font-bold text-center bg-slate-500 py-10">Create Your Notes Here</h1>
</div>
<div className="flex  h-screen">
    
    <div  id="note-form" className="flex flex-col py-10 px-30 bg-purple-50 rounded-lg shadow-md w-1/2">
    <input  onChange={HeadingChange} type="text" placeholder="Enter Heading Here" className="border-2 border-gray-300 rounded-md p-2 w-full mb-4"/>
    
    <textarea onChange={DescriptionChange} placeholder="Enter Description Here" className="border-2 border-gray-300 rounded-md p-2 w-full mb-4 h-52"></textarea>
    <button  onClick={saveNote} className="bg-blue-500 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded">SAVE</button>
    </div>
    <div className=" px-30 py-10 grid grid-cols-2 gap-4 h-full w-full bg-purple-50  rounded-lg shadow-md ">
    {notes.map((note, index) => (
      <div key={index} className="border-2 border-gray-300 rounded-md pr-4 pl-4 m-4 gap-8 w-70 h-60mb-4" style={{ backgroundImage: `url('https://image.slidesdocs.com/responsive-images/docs/blank-frame-style-vector-template-leaves-word-template_2fd7a9e427__1131_1600.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <h2  className="text-xl font-bold">{note.heading}
        </h2>
        <p className="text-gray-600">{note.description}</p>
        <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded mt-4" onClick={() => deleteNote(index)}>DELETE</button>
      </div>
    ))}
     </div>

</div>


</>



)


}
export default Page;