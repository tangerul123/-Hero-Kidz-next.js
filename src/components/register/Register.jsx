"use client";

import { useState } from "react";
import Link from "next/link";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaGoogle,
} from "react-icons/fa";
import { postUser } from "@/actions/server/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

const Register = () => {
    const params = useSearchParams();
    const callbackUrl = params.get("callbackUrl") || "/";
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        console.log(data);
        const result = await postUser(data);
        console.log(result);
        if (result.error) {
            alert(result.error);
        } else {
            alert(result.message || "User created successfully");
            
           const reult = signIn("credentials",{
             email: data.email,
             password: data.password,
             callbackUrl: callbackUrl
           })
        }
    }

    return (
        <section className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
            <div className="card w-full max-w-md bg-base-100 shadow-2xl">
                <div className="card-body">
                    <div className="text-center mb-6">
                        <h1 className="text-3xl font-bold text-primary">
                            Create Account
                        </h1>
                        <p className="text-base-content/70 mt-2">
                            Register to get started
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Name */}
                        <div>
                            <label className="label">
                                <span className="label-text">Full Name</span>
                            </label>

                            <label className="input input-bordered flex items-center gap-2">
                                <FaUser className="text-primary" />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="grow"
                                    name="name"
                                />
                            </label>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>

                            <label className="input input-bordered flex items-center gap-2">
                                <FaEnvelope className="text-primary" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="example@gmail.com"
                                    className="grow"
                                />
                            </label>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>

                            <label className="input input-bordered flex items-center gap-2">
                                <FaLock className="text-primary" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="********"
                                    name="password"
                                    className="grow"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="cursor-pointer"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </label>
                        </div>

                        {/* Register Button */}
                        <button type="submit" onSubmit={handleSubmit} className="btn btn-primary w-full">
                            Create Account
                        </button>
                    </form>

                    <div className="divider">OR</div>

                    {/* Google */}
                    <button className="btn btn-outline w-full">
                        <FaGoogle />
                        Continue with Google
                    </button>

                    <p className="text-center mt-5 text-sm">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-primary font-semibold hover:underline"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Register;