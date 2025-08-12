'use client'
import { usePathname, useSearchParams, useRouter } from "next/navigation"
export default function Page() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  console.log(pathname);
  const router = useRouter();

 const name = searchParams.get('name') || 'Guest';
 const color = searchParams.get('color') || 'black';

 function updateQueryParams(key,values){
    const params = new URLSearchParams(searchParams);
    console.log(params);
    params.set(key, values);

    router.push(`${pathname}?${params.toString()}`);
   
  }
 
  

  return (
    <>
    
      <h1 style={{ color }}>Hello, {name}!</h1>
      <button onClick={() => updateQueryParams('name', 'Jhanvi')}>Set name by Jhanvi</button>
      <button onClick={() => updateQueryParams('name', 'Bebo')}>Set name by Bebo</button>
      <button onClick={() => updateQueryParams('color', 'red')}>set color to Red</button>
      <button onClick={() => updateQueryParams('color', 'blue')}>set color to blue</button>
    </>
    

  );
}