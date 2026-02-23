import { useState, useEffect } from "react";
import "../App.css";
import { createBoard } from "./utils";

function GridLayout() {
  const [count, setCount] = useState(0);
  const [listCube, setListCube] = useState([]);
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    setCount(0);
    setListCube(createBoard());
  }, [flag]);

  function test() {
    alert(`you win --- clicks: ${count}`);
    setFlag(!flag);
  }

  const killCell = (idx) => {
    setListCube(
      listCube.map((i) => {
        return i === idx ? "" : i;
      }),
    );
  };

  return (
    <div>
      <div className="titel">
        <h2>Welcome to the game</h2>
        <h1>Finf the Color!</h1>
        <div className="border-pink"></div>
      </div>

      <div className="parent">
        {listCube.map((item, idx) => (
          <div key={idx} onClick={() => killCell(idx)}>
            {idx === item ? (
              <p onClick={() => setCount(count + 1)} className="bbb"></p>
            ) : item === "good" ? (
              <p className="bbb" onClick={test}></p>
            ) : (
              <p className="aaa"></p>
            )}
          </div>
        ))}
      </div>

      <div className="clicks">clicks: {count}</div>
      <div className="clicks">keep serching 11111</div>
    </div>
  );
}

export default GridLayout;
