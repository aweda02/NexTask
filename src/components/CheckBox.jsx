import React,{useState} from "react";
import '../App.css';

function CheckBox({ checked }) {
  const [isChecked, setIsChecked] = useState(checked);

  function checkChange() {
    setIsChecked(!isChecked);
  }
  return (
  <label class="custom-checkbox">
  <input type="checkbox"
  checked={isChecked}
      onChange={checkChange}/>
  <span class="checkmark"></span>
  </label>
  )
}

export default CheckBox;