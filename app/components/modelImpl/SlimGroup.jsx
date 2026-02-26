import React from "react";
import Slim from "../Slim";

export default function SlimGroup() {
  return (
    <div
      className="grid grid-cols-2 md:w-7/12 select-none
     grid-rows-2 gap-4 text-white"
    >
      <Slim>
        <div className="w-full h-fit px-4">
          <img
            src="/ip1.png"
            alt="Image 1"
            className="w-full h-full object-cover select-none"
          />
        </div>
      </Slim>{" "}
      <Slim>
        <div className="w-full h-fit px-4">
          <img
            src="/ip2.png"
            alt="Image 1"
            className="w-full h-full object-cover select-none"
          />
        </div>
      </Slim>{" "}
      <Slim>
        <div className="w-full h-fit px-4">
          <img
            src="/ip3.png"
            alt="Image 1"
            className="w-full h-full object-cover select-none"
          />
        </div>
      </Slim>{" "}
      <Slim>
        <div className="w-full h-fit px-4">
          <img
            src="/ip4.png"
            alt="Image 1"
            className="w-full h-full object-cover select-none"
          />
        </div>
      </Slim>
    </div>
  );
}
