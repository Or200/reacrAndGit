import React from "react";
import "../style/Cube.css";

function Cube({ count, setCount }) {
  return <div onClick={()=> 
    
    setCount(count + 1)} className="cube"></div>;
}

export default Cube;
