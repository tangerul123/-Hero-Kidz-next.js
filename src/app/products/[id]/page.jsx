import { collections, dbConnect } from "@/app/lib/dbConnect";
import Image from "next/image";
import {
  FaStar,
  FaShoppingCart,
  FaBolt,
  FaCheckCircle,
} from "react-icons/fa";
import { ObjectId } from "mongodb";
import { notFound } from "next/navigation";
import CartButton from "@/components/button/CartButton";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const collection = await dbConnect(collections.PRODUCTS);

  const product = await collection.findOne({
    _id: new ObjectId(id),
  });

  

  const discountPrice = Math.round(
    product.price - (product.price * product.discount) / 100
  );

  return {
    title: `${product.title} | Hero Kidz`,

    description:
      product.description?.slice(0, 160) ||
      `Buy ${product.title} at the best price from Hero Kidz.`,

    keywords: [
      product.title,
      "Kids Toys",
      "Educational Toys",
      "Hero Kidz",
      "Bangladesh Toy Store",
    ],

    alternates: {
      canonical: `https://hero-kidz-opal.vercel.app/products/${id}`,
    },

    openGraph: {
      title: product.title,
      description:
        product.description?.slice(0, 160) ||
        `Buy ${product.title} from Hero Kidz.`,

      url: `https://hero-kidz-opal.vercel.app/products/${id}`,

      siteName: "Hero Kidz",

      type: "website",

      images: [
        {
          url: product.image,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: product.title,
      description:
        product.description?.slice(0, 160) ||
        `Buy ${product.title} from Hero Kidz.`,
      images: [product.image],
    },

    other: {
      "product:price:amount": discountPrice.toString(),
      "product:price:currency": "BDT",
    },
  };
}

const ProductDetails = async ({ params }) => {
  const collection = await dbConnect(collections.PRODUCTS);
  const { id } = await params;
  const productDoc = await collection.findOne({
    _id: new ObjectId(id),
  });

  if (!productDoc) return notFound();
  const product = JSON.parse(JSON.stringify(productDoc));

  const discountPrice = Math.round(
    product.price - (product.price * product.discount) / 100
  );

  return (
    <section className="max-w-7xl mx-auto px-5 py-12">

      <div className="grid lg:grid-cols-2 gap-12">

        {/* Image */}

        <div className="bg-base-100 rounded-2xl shadow-lg p-8">

          <div className="relative h-[500px]">

            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain"
            />

          </div>

        </div>

        {/* Details */}

        <div>

          <div className="badge badge-error mb-3">
            {product.discount}% OFF
          </div>

          <h1 className="text-4xl font-bold">
            {product.title}
          </h1>

          <p className="text-gray-500 mt-2">
            {product.bangla}
          </p>

          <div className="flex items-center gap-6 mt-5">

            <div className="flex items-center gap-1">

              <FaStar className="text-yellow-500" />

              {product.ratings}

            </div>

            <span>{product.reviews} Reviews</span>

            <span>{product.sold} Sold</span>

          </div>

          <div className="mt-6 flex items-center gap-4">

            <span className="text-5xl font-bold text-primary">

              ৳{discountPrice}

            </span>

            <span className="line-through text-xl text-gray-400">

              ৳{product.price}

            </span>

          </div>

          <div className="mt-8 flex gap-4">

            <CartButton product={product}></CartButton>

            <button className="btn btn-secondary btn-lg flex-1">

              <FaBolt />

              Buy Now

            </button>

          </div>

          <div className="divider"></div>

          <div className="space-y-3">

            {product.info.map((item, index) => (

              <div
                key={index}
                className="flex gap-3 items-start"
              >

                <FaCheckCircle className="text-success mt-1" />

                <p>{item}</p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Description */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-6">

          Product Description

        </h2>

        <div className="bg-base-100 rounded-xl shadow p-8 whitespace-pre-line leading-9">

          {product.description}

        </div>

      </div>

      {/* FAQ */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-8">

          Frequently Asked Questions

        </h2>

        <div className="space-y-3">

          {product.qna.map((faq, index) => (

            <div
              key={index}
              className="collapse collapse-arrow bg-base-200"
            >

              <input type="radio" name="faq" />

              <div className="collapse-title font-semibold">

                {faq.question}

              </div>

              <div className="collapse-content">

                {faq.answer}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ProductDetails;