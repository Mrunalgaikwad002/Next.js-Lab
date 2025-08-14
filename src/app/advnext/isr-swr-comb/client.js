"use client";

import useSWR from 'swr';
const fetcher = (...args) => fetch(...args).then(res => res.json());

export default function UserClient({initialData}) {
const {data,error, isLoading} = 
useSWR('https://jsonplaceholder.typicode.com/users',
    fetcher, {fallback: initialData}
);

    if(isLoading){
     return <p>Loading...</p>;
};

 if (error) {
     return <p>Error loading data</p>;
 }
   
return (
    <>  
    <h1>ISR-SWR Combined Page</h1>
    <ul>  
        {data.map(user => (
            <li key={user.id}>
                {user.name}
            </li>
            
        ))} 
        <small>initial data from ISR (60s cache)- updated in background with SWR </small> 
</ul>
</>
)





}