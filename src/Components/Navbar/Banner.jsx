import React from "react";

const Banner = () => {
  return (
    <div className="relative h-96 w-full">
      <img
        src="../../../public/Banner-min.jpg"
        alt="Banner"
        className="object-cover w-full h-full brightness-75"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      <div className="absolute inset-0 flex items-center justify-between m-10">
        <div className="flex justify-between w-[600px]">
          <div>
            <h1 className="text-white text-4xl font-bold drop-shadow-lg px-4">
              Bid on Unique Items from <br /> Around the World
            </h1>
            <p className="text-white italic mt-2">
              Discover rare collectibles, luxury goods, and vintage <br />{" "}
              treasures in our curated auctions
            </p>
            <button className="px-6 py-2 mt-2 border border-white text-white rounded-2xl hover:bg-white hover:text-black transition duration-300 cursor-pointer">
              Explore Auctions
            </button>
          </div>

          <div></div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
