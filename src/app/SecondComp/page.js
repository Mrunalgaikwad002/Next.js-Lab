'use client'
import useCustomHook from "@/components/useCustomHook";
const SecondComp = () => {
    const clickedOne = useCustomHook(0, "SecondComp");


    
  return (
    <div>
        <h2>Second Component</h2>
        <button onClick={clickedOne}>Click Me</button>
    </div>
  )
}

export default SecondComp