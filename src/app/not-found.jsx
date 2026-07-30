"use client";

import Link from "next/link";
import { FaHome, FaSearch, FaExclamationTriangle } from "react-icons/fa";

const Error404 = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="text-center max-w-xl">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-28 h-28 rounded-full bg-error/10 flex items-center justify-center animate-bounce">
            <FaExclamationTriangle className="text-6xl text-error" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-primary">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-base-content/70 mt-2">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

          <Link href="/" className="btn btn-primary">
            <FaHome />
            Back to Home
          </Link>

          <Link href="/products" className="btn btn-outline">
            <FaSearch />
            Browse Products
          </Link>

        </div>

        {/* Decorative animation */}
        <div className="mt-14 flex justify-center gap-3">
          <span className="loading loading-dots loading-lg text-primary"></span>
        </div>

      </div>
    </section>
  );
};

export default Error404;