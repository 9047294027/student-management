import { useState } from 'react'
import Student from './Components/Student';
import './App.css'
import ProCom from './Components/ProCom'
import TwoWayBind from './Components/TwoWayBind';
import ConditionalCom from './Components/ConditionalCom';

function App() {
  const [count, setCount] = useState(100);
  //counts,set count in set data 
  const increase= () =>{setCount(count+100)};

  return (
    <>
      <h1>Hello sabarish</h1>
      <Student/>
      <button onClick={increase}>ADD</button>
      <p>{count}</p>
      <button onClick={() => setCount(count-50)}>Decrease</button>

      <ProCom name={"hai"}desc={"ababaa"}/>

      <ConditionalCom isLoggedIn={true}/>

      <TwoWayBind />
    </>
  )
}

export default App
