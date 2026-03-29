import React, { useState } from 'react'

const App = () => {
  let[count,setCount]=useState(0)
  function increment(){
    count++
    setCount(count)//rerender(dubra call the function jissese count value har ek jagah update hojayega)
  }
  function reset(){
    setCount(0)
  }
  return (
    <div>
      <p>Counter:{count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App
