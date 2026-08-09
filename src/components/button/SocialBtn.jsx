"use client";
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';

import React from 'react';
import { FaGoogle } from 'react-icons/fa';
import Swal from 'sweetalert2';

const SocialBtn = () => {
    const params = useSearchParams();
    console.log(params.get("callbackUrl")|| "/");
    
    const router = useRouter();
    const handleSignIn = async () => {
        const result = await signIn("google", { redirect: "false", callbackUrl: params.get("callbackUrl")|| "/" });
        console.log(result);
        if (result.ok) {
            Swal.fire("Success", "Login successful", "success")
            router.push("/")
        } else {
            Swal.fire("Error", "Login failed", "error")
        }

    }
    return (
        <div>
            {/* Google */}
            <button onClick={handleSignIn} className="btn btn-outline w-full">
                <FaGoogle />
                Continue with Google
            </button>
        </div>
    );
};

export default SocialBtn;