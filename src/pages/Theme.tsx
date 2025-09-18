import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Theme() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state: any) => state.theme.darkMode);

  const handleToggle = () => {
    dispatch({
        type: "CLICKTHEME" 
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bài 6</h1>
      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "5px",
          width: "200px",
          backgroundColor: darkMode ? "black" : "white",
          color: darkMode ? "white" : "black",
        }}
      >
        <label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={handleToggle}
          />
          {darkMode ? " Tối" : " Sáng"}
        </label>
      </div>
    </div>
  );
}