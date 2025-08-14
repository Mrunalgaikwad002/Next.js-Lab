"use client";
import useSWR from 'swr';

const fetcher=(...args)=>fetch(...args).then(res=>res.json());

 export default function SWRPage() {
    
    const {data,error, isLoading} = useSWR('https://jsonplaceholder.typicode.com/users',fetcher);
  
if(isLoading){
     return <p>Loading...</p>;
};

 if (error) {
     return <p>Error loading data</p>;
 }
    
    return (
        <>
            <h1>SWR Page</h1>
            <ul>
                {data.map(user => (
                    <li key={user.id}>
                        {user.name}
                    </li>
                ))}
            </ul>
    
        </>
    );
 }

 