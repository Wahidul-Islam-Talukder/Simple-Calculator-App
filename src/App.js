import {
  useState,
  useRef
} from "react"; 
import "./App.css";

function App() { 
 const inputRef = useRef(null); 
  const resultRef = useRef(null); 
  const firstValueRef = useRef(null);

  const [result, setResult] = useState(0); 
  const [expression, setExpression] = useState("");
  const [opCount, setOpCount] = useState(0);
 
  function plus(e) { 
   
  e.preventDefault();
    const val = Number(inputRef.current.value || 0);
    const isFirst = opCount === 0;
    
       if(isFirst) {
        firstValueRef.current = val;
        setExpression(`${val} +`);
        setResult(val);
        setOpCount((c) => c+1);
      } else {
        setExpression(`${result} + ${val}`);
        setResult(result + val);
        setOpCount((c) => c+1);
       }
       if (inputRef.current) inputRef.current.value = "";
    };   
 
  function minus(e) { 
   
    e.preventDefault();
      
    const val = Number(inputRef.current.value || 0)
    
      const isFirst = opCount === 0; 
      
      if(isFirst) {
        firstValueRef.current = val;
        setExpression(`${val} -`);
        setResult(val);
        setOpCount((c) => c+1);
      } else {
        setExpression(`${result} - ${val}`);
        setResult((prev) => prev - val);
      setOpCount((c) => c+1);
      }

       if (inputRef.current) inputRef.current.value = "";

  };


   
 
  function times(e) { 
    e.preventDefault();
    const val = (Number(inputRef.current.value) || 0);
    const isFirst = opCount === 0;

    if (isFirst){
      firstValueRef.current = val; 
      setExpression(`${val} *`);
      setResult(val);
      setOpCount((c) => c+1);
    } else {
      setExpression(`${result} * ${val}`);
      setResult(result * val);
      setOpCount((c) => c+1);
    }
       if (inputRef.current) inputRef.current.value = "";
  }; 
 
   function divide(e) { 
    e.preventDefault();
    const val = Number(inputRef.current.value || 0);
    const isFirst = opCount === 0;
    console.log("divide() start:", { opCount, result, val, isFirst });

    //handle divide-by-zero right away
    if (!isFirst && val ===0) {
      setExpression(`${result} / ${val}`);
      setResult(() => Infinity);
      setOpCount((c) => c+1);
      if(inputRef.current) inputRef.current.value = "";
      return; 
    
    }

    if (isFirst){
      firstValueRef.current = val; 
      setExpression(`${val} /`);
      setResult(val);
      setOpCount((c) => c+1);
    } else {
      setExpression(`${result} / ${val}`);
      setResult(result / val);
      setOpCount((c) => c+1);
    }
       if (inputRef.current) inputRef.current.value = "";
  }; 

  function resetInput(e) { 
    e?.preventDefault();
    
    if(inputRef.current) inputRef.current.value = "";
    setExpression("");
    firstValueRef.current = null;
  }; 
 
  function resetResult(e) { 
    e?.preventDefault();
    
    setResult(0);
    setExpression("");
    setOpCount(0);

    firstValueRef.current = null;
    if (inputRef.current) inputRef.current.value = "";
  };
 
  return ( 
    <div className="App"> 
      <div> 
        <h1>Simplest Working Calculator</h1> 
      </div> 
      <form> 
        {opCount === 0? null
        : opCount ===1 ? 
        (<p ref={resultRef}>Input: {expression || firstValueRef.current}</p>)
        : (<p ref={resultRef}>Input:{expression} Result:{result} </p>)
        }
        <input
          pattern="[0-9]" 
          ref={inputRef} 
          type="number" 
          placeholder="Type a number" 
        /> 
        <button type="button" onClick={plus}>add</button>
        <button type="button" onClick={minus}>minus</button>
        <button type="button" onClick={times}>multiply</button>
        <button type="button" onClick={divide}>divide</button>
        <button type="button" onClick={resetInput}>Reset Input</button>
        <button type="button" onClick={resetResult}>Reset Result</button>
        
      </form> 
    </div> 
  ); 
} 
 
export default App; 
