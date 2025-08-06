import Link from 'next/link';

export default function Custom500() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold mb-4">500 - Server-side Error</h1>
      <p className="text-lg mb-4">Oops! Something went wrong.</p>
      <Link href="/">
        <a className="text-blue-500 underline">Go back home</a>
      </Link>
    </div>
  );
}