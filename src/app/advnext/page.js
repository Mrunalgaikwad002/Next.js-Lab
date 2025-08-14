"use client";
import Link from 'next/link';   

export default function page() {
return (
  <>
	<h1>This is AdvNext ISR Page</h1>
	<Link href="/advnext/isr">Go to ISR Page</Link>
    <Link href="/advnext/swr">Go to SWR Page</Link>
    <Link href="/advnext/isr-swr-comb">Go to isr-swr-comb Page</Link>
  </>
)
}
