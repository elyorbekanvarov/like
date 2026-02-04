import React, { useReducer } from "react";
import data from "../src/data";
import { reducer } from "./services";
function App() {
  const [images, dispatch] = useReducer(reducer, data);
  return (
    <div className="images-container">
      {images.map((image) => (
        <div key={image.id}>
          <img src={image.url} alt="" />

          <div className="buttons-container">
            <button
              onClick={() => dispatch({ type: "AddLike", payload: image.id })}
            >
              👍🏻 {image.likes}
            </button>
            <button
              onClick={() => dispatch({ type: "DisLike", payload: image.id })}
            >
              👎🏻 {image.disLikes}
            </button>
            <button
              onClick={() => dispatch({ type: "Delete", payload: image.id })}
            >
              🗑
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
