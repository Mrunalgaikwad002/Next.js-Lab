import {redirect} from 'next/navigation';

export default async function Page({params}) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

const user = users.find (u=> u.username === params.username);
if (!user) {
  return <h1>User not found</h1>;
}
    redirect(`https://${user.website}`);
    }
