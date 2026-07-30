

import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ product }) => {
    const discountPrice = Math.round(
        product.price - (product.price * product.discount) / 100
    );

    return (
        <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200">
            {/* Image */}
            <figure className="relative h-64 overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                />

                {product.discount > 0 && (
                    <div className="badge badge-error absolute top-3 left-3 text-white">
                        -{product.discount}%
                    </div>
                )}
            </figure>

            {/* Body */}
            <div className="card-body p-4">
                <h2 className="card-title text-lg line-clamp-2">
                    {product.title}
                </h2>

                <p className="text-sm text-gray-500">
                    {product.bangla}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-4 text-sm mt-1">
                    <div className="flex items-center gap-1">
                        <FaStar className="text-yellow-400" />
                        <span>{product.ratings}</span>
                    </div>

                    <span>{product.reviews} Reviews</span>

                    <span>{product.sold} Sold</span>
                </div>

                {/* Price */}
                <div className="mt-3 flex items-center gap-3">
                    <span className="text-2xl font-bold text-primary">
                        ৳{discountPrice}
                    </span>

                    {product.discount > 0 && (
                        <span className="line-through text-gray-400">
                            ৳{product.price}
                        </span>
                    )}
                </div>

                {/* Button */}
                <div className="card-actions mt-4">
                    <button className="btn btn-primary w-full">
                        <FaShoppingCart />
                        Add to Cart
                    </button>
                </div>
                <div className="card-actions mt-2">
                    <Link href={`/products/${product._id}`} className="w-full">

                        <button className="btn btn-primary btn-outline w-full">
                            <FaShoppingCart />
                            View Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;