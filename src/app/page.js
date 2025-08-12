
// 'use client'
// import'./globals.css';
// import { useState, useEffect } from 'react';
// export const page = () => {
//   const [posts, setPosts]=useState([]);

//   useEffect(() => {
  
//     setTimeout(() => {

//       setPosts([
//         { id: 1, title: 'Post 1', content: 'this is blog 1' },
//         { id: 2, title: 'Post 2', content: 'this is blog 2' },
//         { id: 3, title: 'Post 3', content: 'this is blog 3' },
//       ]);
  
//     }, 2000)
//   }, []);

//   return (
//     <>
//     <div className='container'>
//     {posts.length ==0 ?(
//       posts.map((p) => (
//         <div key={post.id}classname="post">
//           <h2 classname="post-title">{p.title}</h2>
//           <p classname="post-content">{p.content}</p>
//         </div>
//       ))
//     ):(
//       Array(3).fill(0).map((_, index) => (
//       <div className="post skeleton" key={index}>
//         <div className="skeleton-title"></div>
//         <div className="skeleton-line"></div>
//         </div>
//       )))}
//       </div>
//     </>

//   );
// }
// export default page;
 export default async function Page() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();


return (

<>
<h1>Users List</h1>
{users.map((user) => (
  <div key={user.id}>
    <a href={`/${user.username}`} target="_blank">
<h3>{user.name}</h3>
</a>
<p>  {user.email}</p>
</div>
))}
</>

);
}