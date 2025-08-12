import { useParams } from 'next/navigation';

export default function BlogPost() {
  const { slug } = useParams();

  return (
    <main>
      <h1>Blog Post</h1>
      <p>Slug: {slug}</p>
    </main>
  );
}