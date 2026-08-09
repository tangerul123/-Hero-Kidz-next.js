"use client";

import { usePathname, useRouter } from "next/navigation";
import { FaShoppingCart } from "react-icons/fa";

const CartButton = ({ product }) => {
    const isLogin = false;
    const router = useRouter();
    const path = usePathname();
    const handleAddToCart = () => {
        if(isLogin) {
            console.log("Add to cart", product._id);
        } else {
            router.push(`/login?callbackUrl=${path}`);
        }
    }
    return (
        <div>
            <button onClick={handleAddToCart} className="btn btn-primary w-full">
                <FaShoppingCart />
                Add to Cart
            </button>
        </div>
    );
};

export default CartButton;