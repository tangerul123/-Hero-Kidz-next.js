import { collections, dbConnect } from "@/app/lib/dbConnect";
import ProductCard from "../cards/ProductsCard";

const Products = async () => {
  const collection = await dbConnect(collections.PRODUCTS);
  const products = await collection.find({}).toArray();

  

  return (
    <div>
      <h2 className="text-center text-4xl font-bold mb-12">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
        {products.map((product) => (
          <ProductCard
            key={product._id.toString()}
            product={{
              ...product,
              _id: product._id.toString(),
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;