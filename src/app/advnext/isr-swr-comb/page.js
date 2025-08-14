import UserClient from './client';
export default async function ISRSWRPage() {

    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1',
       { next: { revalidate: 60 }}// Revalidate every 10 seconds
    )

const initialData = await res.json()

// props passing to client component
    return (
        
            <UserClient initialData={initialData} />
        
    )

}