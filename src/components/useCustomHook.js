import React, {useState, useEffect} from 'react'

const useCustomHook =(intialvalue,componentname) => {
    const [counter, setCounter] = useState(intialvalue);

    function counterApp() {
        setCounter(counter + 1);
    }

    useEffect(() => {
        console.log(componentname+"counter clicked"+ counter+' times');
    }, [counter]);

    return counterApp;
}

export default useCustomHook;