import { useState } from "react";

const Arr = () => {
  const [arr, setArr] = useState([10, 20, 30]);

  const btnClick = () => {
    const newArr = [...arr];
    newArr.push(newArr.length * 10 + 10);

    setArr(newArr);
    console.log(newArr.length);
  };

  return (
    <>
      <h1>{arr.join(", ")}</h1>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-black font-bold py-2 px-4 rounded"
        onClick={btnClick}
      >
        CLICK
      </button>
    </>
  );
};

export default Arr;