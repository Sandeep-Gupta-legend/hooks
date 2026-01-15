import { useRef } from "react";

function InputFocus() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Enter name" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default InputFocus;
