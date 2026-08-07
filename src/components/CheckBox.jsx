import React,{useState} from "react";
import '../App.css';

function CheckBox({ checked }) {
  const [isChecked, setIsChecked] = useState(checked);

  function checkChange() {
    setIsChecked(!isChecked);
  }
  return (
  <label className="custom-checkbox">
  <input type="checkbox"
  checked={isChecked}
      onChange={checkChange}/>
  <span className="checkmark"></span>
  </label>
  )
}

export default CheckBox;