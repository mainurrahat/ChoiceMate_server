import React from "react";
import AllProducts from "../AllProducts/AllProducts";

const Home = () => {
  return (
    <div>
      <h2 className="text-4xl text-center font-bold">
        Explore Cutting-Edge Gadgets
      </h2>
      <AllProducts></AllProducts>
      <h2>This is home page finished</h2>
      {/* <Books></Books> */}
    </div>
  );
};

export default Home;
