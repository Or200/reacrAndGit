import React from 'react';
import Cube from './Cube';
import '../App.css'


function GridLayout() {
let listCube = [];
for(let i=0;i<100;i++){
  listCube.push(<Cube/>)
}

  return (
    <div>
        <div className='titel'>
            <h2>Find the  </h2><h1>Secret Color!</h1>
            <div className='border-pink'></div>
        </div>
        <div className="parent">

        {listCube.map((item)=>{
          return (item)
        })}
        </div>
      
    </div>
  );
}

export default GridLayout;
