import React from "react";

const ShowAllProducts = ({ Product }) => {
  const { product_id, product_title, product_image, price } = Product;
  console.log(product_id, product_title, product_image, price);
  return (
    <div>
      
      <div className="border-2 rounded-xl p-7 space-y-5">
        <img
          className="rounded-xl  items-center mx-auto h-[280px] w-[300px]"
          src={product_image}
        />

        <h2 className="text-2xl font-bold">{product_title}</h2>
        <h1 className="text-xl font-bold">Price :{price} $</h1>
        <button className="btn bg-blue-400 text-black text-sm font-bold">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ShowAllProducts;
// {
//     "product_id": "P024",
//     "product_title": "Huawei Watch GT 3",
//     "product_image": "https://example.com/huaweigt3.jpg",
//     "category": "Smartwatch",
//     "price": 299,
//     "description": "Stylish and functional smartwatch with long battery life.",
//     "specification": [
//       "1.43-inch AMOLED",
//       "SPO2 monitor",
//       "Dual GPS"
//     ],
//     "availability": true,
//     "rating": 4.3
//   }
