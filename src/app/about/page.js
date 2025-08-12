'use client';
import { useRouter } from "next/navigation";

function page() {
    const router = useRouter();
  return (
   <main>
<h1>About Page</h1>
<p>This is the about page of our Next.js application.</p>
<button onClick={() => router.push('/')}>Go to home Page</button>
   </main>
  )
}

export default page