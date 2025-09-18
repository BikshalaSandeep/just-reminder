import React, { useRef } from "react";

const InputFocus = () => {

    const inputRef= useRef(null);

    const focusInput=()=>{
        inputRef.current.focus();
    };
 

  return (
    <div>
        <input ref={inputRef} placeholder="type here ..."/>
        <button onClick={focusInput}>Focus button</button>
      
    </div>
  );
};

export default InputFocus;
