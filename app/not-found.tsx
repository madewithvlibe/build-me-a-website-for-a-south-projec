import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-50">
      <div className="text-center space-y-6 px-6">
        <h1 className="text-earth-900">404</h1>
        <h2 className="text-earth-900">Page Not Found</h2>
        <p className="text-lg text-earth-700 font-light max-w-md mx-auto">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-primary inline-block">
          Return Home
        </Link>
      </div>
    </div>
  );
}
