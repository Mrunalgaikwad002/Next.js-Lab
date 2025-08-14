'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <>
      <div className="navlink">
        <h1>Welcome to the Home Page</h1>
        <Link href="/about">About</Link>
        <Link href="/product/123">Product 123</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/blog/nextjs-routing">Blog Post: Next.js Routing</Link>
        <Link href="/random-page">Broken Link (404)</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/customhook">Custom Hook Example</Link>
        <Link href ="/params">Params</Link>
        <Link href="/advnext"> ADVNext</Link>
        <Link href="/advnext/isr"> ADV ISR Page</Link>
        <Link href="/advnext/swr"> ADV SWR Page</Link>
        <Link href="/advnext/isr-swr-comb"> ISR-SWR Combined Page</Link>

      </div>
      <style jsx>{`
        .navlink {
          display: flex;
          justify-content: space-around;
        }
      `}</style>
    </>
  );
}