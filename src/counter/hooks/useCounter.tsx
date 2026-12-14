import { useState } from "react"

export const useCounter = (initialValue: number) => {

  const [counter, setCounter] = useState(initialValue)

  const handleAdd = ()=>{
    setCounter((prev)=> prev+1)
  }

    const handleSubtract = ()=>{
    setCounter((prev)=> prev-1)
  }
  
    const handleReset = ()=>{
    setCounter(5)
  }

  return {
    //Values
    counter,
    //Methods / Actions
    handleAdd,
    handleSubtract,
    handleReset
  }
}

export default useCounter
