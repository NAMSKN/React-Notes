import { useState } from "react";

export default function Exercise1() {
  const [count, setCount] = useState(0);
  const [clicked, setClicked] = useState(false);

  return ( 
  <button
      onClick={() => {
        setCount((c) => c + 6);
        setClicked(true);
      }}
    >
      {clicked ? `Count is ${count}` : "Exercise 1"}
    </button>

  );
}

/*
Export default marks Counter as the main export of this file.  
It lets you import it easily: import Counter from './Counter';  
Without default, you’d need a named import with curly braces.  

useState creates a reactive count value that updates the UI when changed.  

Return is required to render JSX; without it, nothing shows on screen. 
*/