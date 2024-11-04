import React from "react";
import error_pic from "../../../public/wev.png";
const Errorpage = () => {
  return (
    <div>
      {/* <h3 className="text-5xl">You ar in a wrong page</h3> */}
      <h2 className="text-8xl text-center">Page 404</h2>
      <img className="rounded-2xl mx-auto m-5 border-2 " src={error_pic} />
    </div>
  );
};

export default Errorpage;
