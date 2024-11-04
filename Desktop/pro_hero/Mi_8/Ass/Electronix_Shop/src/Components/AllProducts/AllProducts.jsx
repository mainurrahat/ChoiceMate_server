import React from "react";
import { useEffect, useState } from "react";
import ShowAllProducts from "../ShowAllProducts/ShowAllProducts";

const AllProducts = () => {
  const [Products, setProducts] = useState([]);
  useEffect(() => {
    fetch("../../../public/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  // console.log(Products.product_id);

  return (
    <div>
      <h2>this is from Allproducts</h2>
      <p>ami -{Products.length}</p>
      <div className="flex gap-6">
        <div className="flex flex-col gap-10 mt-10 w-fit  ">
          <button className="btn">All Products</button>
          <button className="btn">Iphone</button>
          <button className="btn">Macbook</button>
          <button className="btn">Laptop</button>
          <button className="btn">SmartWatch</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Products.map((Product) => (
            <ShowAllProducts
              Product={Product}
              key={Product.product_id}
            ></ShowAllProducts>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
