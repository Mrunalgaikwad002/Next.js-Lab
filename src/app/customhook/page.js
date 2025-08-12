'use client';
import useCustomHook from "@/components/useCustomHook";

const FirstComp = () => {

    const clickedOne = useCustomHook(0);
    return (
        <div>
            <h2>First Component</h2>
           <button onClick={clickedOne}>Click Me</button> 
        </div>
    );
}

export default FirstComp;
