export default async function Page() {

    const data = await fetch('https://jsonplaceholder.typicode.com/posts/1',
       { next: { revalidate: 10 }}// Revalidate every 10 seconds
    )
// console.log (res,next);
    const post = await data.json()
    console.log(post, "posts from api");
    return(
<>
<h1>ISR Page</h1>
<h2>{post.title}</h2>
<p>{post.body}</p>
<p>Regenerate every 10 seconds</p>
</>

    )

}