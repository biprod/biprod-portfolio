import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-3xl font-bold text-foreground">
            Page Not Found
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Oops! The page you're looking for seems to have wandered off into
            the digital void. Let's get you back on track.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
          <div className="relative bg-card border border-border rounded-xl p-8 space-y-6">
            <div className="flex items-center justify-center gap-2">
              <Search size={24} className="text-accent" />
              <p className="text-foreground font-semibold">
                What were you looking for?
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="btn-primary justify-center">
                <Home size={18} />
                Back to Home
              </Link>
              <button
                onClick={() => window.history.back()}
                className="btn-secondary justify-center"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <p className="text-sm text-muted-foreground">
            If you believe this is an error, please{" "}
            <a
              href="mailto:bi.your.product@gmail.com"
              className="text-accent hover:text-primary transition-colors underline"
            >
              contact me
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
