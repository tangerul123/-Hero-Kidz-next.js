"use client";
import Link from "next/link";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "next-auth/react"
import Swal from "sweetalert2";
import { useRouter, useSearchParams } from "next/navigation";
import SocialBtn from "../button/SocialBtn";


const Login = () => {
  const params = useSearchParams();
  const callBack = params.get("callbackUrl") || "/";
  const handleLogin = async (e) => {
    e.preventDefault();
    // Login logic here
    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");
    const form = {
      email,
      password,
    };

    const result = await signIn("credentials", { email: form.email, password: form.password, callbackUrl: params.get("callbackUrl") || "/" });

    if (!result.ok) {
      Swal.fire("Error", "email or password is incorrect", "error")
    } else {
      Swal.fire("Success", "Login successful", "success")

    }
  };


  return (
    <section className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300">
        <div className="card-body p-8">
          {/* Heading */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-primary">
              Welcome Back
            </h1>

            <p className="text-base-content/70 mt-2">
              Login to your Hero Kidz account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">
                  Email Address
                </span>
              </label>

              <label className="input input-bordered flex items-center gap-3">
                <FaEnvelope className="text-primary" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="grow"
                  required
                />
              </label>
            </div>

            {/* Password */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">
                  Password
                </span>
              </label>

              <label className="input input-bordered flex items-center gap-3">
                <FaLock className="text-primary" />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  className="grow"
                  required
                />
              </label>
            </div>

            {/* Remember */}
            <div className="flex justify-between items-center text-sm">
              <label className="label cursor-pointer gap-2">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary checkbox-sm"
                />
                <span>Remember me</span>
              </label>

              <Link
                href="/forgot-password"
                className="text-primary hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login */}
            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Login
            </button>
          </form>

          <div className="divider">OR</div>

          {/* Google Login */}
          <SocialBtn></SocialBtn>

          {/* Register */}
          <p className="text-center mt-6 text-sm">
            Dont have an account?{" "}
            <Link
              href={`/register?callbackUrl ${callBack }`}
              className="text-primary font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;