
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Mock recovery request.
    // Replace with the .NET 10 API later.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Request received
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Your password recovery request has been simulated.
          Actual recovery emails will be available when the backend
          is implemented.
        </p>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
        >
          <ArrowLeft size={17} />
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/login"
        className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back to sign in
      </Link>

      <div className="mb-8">
        <div className="mb-5 inline-flex rounded-xl bg-emerald-50 p-3">
          <Mail className="h-6 w-6 text-primary" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Forgot password?
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Enter the email address associated with your account.
          We'll eventually use it to send you a password recovery link.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email address
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
