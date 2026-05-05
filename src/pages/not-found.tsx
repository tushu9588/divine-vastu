import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <AlertCircle className="mx-auto mb-4 h-10 w-10 text-primary" />
        <h1 className="text-2xl font-serif font-bold text-foreground">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you are looking for is not available.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
