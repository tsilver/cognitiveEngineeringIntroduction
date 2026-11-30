import Link from "next/link";
export default function NotFound() {
  return (
    <>
      <h1 className="page-title">Page not found</h1>
      <p>This page isn&apos;t part of the course. <Link href="/">Go to the course home</Link>.</p>
    </>
  );
}
