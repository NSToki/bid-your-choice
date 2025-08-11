import React, { useEffect, useState } from "react";
import { GrFavorite } from "react-icons/gr";

const Bids = ({ handleItemFav, favorites }) => {
  const [bidItems, setBidItems] = useState([]);


  const totalBidAmount = favorites.reduce(
    (total, item) => total + item.currentBidPrice,
    0
  );

  useEffect(() => {
    fetch("BidItems.json")
      .then((res) => res.json())
      .then((data) => {
        setBidItems(data.bidItems);
      })
      .catch((err) => console.error("Error loading bid items:", err));
  }, []);

  return (
    <div className="bg-[#EFF0F7] pb-10">
      {/* Header */}
      <div className="p-10">
        <h1 className="text-4xl text-[#0E2954]">Active Auction</h1>
        <p className="text-[#0E2954] mt-4">
          Discover and bid on extraordinary items
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5">

        <div className="max-w-6xl mx-auto px-4 bg-white rounded-3xl">
          <div className="grid grid-cols-5 font-semibold text-gray-600 border-b p-6 pb-2 mb-2 text-sm">
            <div className="col-span-2">Items</div>
            <div className="text-center">Current Bid</div>
            <div className="text-center">Time Left</div>
            <div className="text-center">Bid Now</div>
          </div>

          {bidItems.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-5 items-center py-3 border-b hover:bg-gray-50 transition"
            >
              <div className="col-span-2 flex items-center space-x-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-cover rounded-md"
                />
                <span className="text-sm text-gray-800">{item.title}</span>
              </div>
              <div className="text-center text-sm text-gray-600">
                ${item.currentBidPrice}
              </div>
              <div className="text-center text-sm text-gray-600">
                {item.timeLeft}
              </div>
              <div className="text-center">
                <GrFavorite
                  className="mx-auto text-gray-500 hover:text-red-500 cursor-pointer"
                  onClick={() => handleItemFav(item)}
                />
              </div>
            </div>
          ))}
        </div>

  
        <div>
          <div className="py-4 px-6 bg-white rounded-3xl border shadow text-xl">
            <div className="flex items-center justify-center gap-2 mb-3 text-red-500 font-semibold">
              <GrFavorite />
              <span>Favorite Items</span>
            </div>

            {favorites.length === 0 ? (
              <>
                <p className="text-center text-gray-600">No favorites yet</p>
                <p className="text-center text-gray-500 text-base">
                  Click the heart icon on any item to add it to your favorites
                </p>
              </>
            ) : (
              <ul className="space-y-3 mb-3">
                {favorites.map((fav) => (
                  <li
                    key={fav.id}
                    className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg border hover:shadow"
                  >
                    <img
                      src={fav.image}
                      alt={fav.title}
                      className="w-10 h-10 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">
                        {fav.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        ${fav.currentBidPrice}
                      </p>
                    </div>
                    <button
                      className="text-red-500 text-sm hover:underline"
                      onClick={() => handleItemFav(fav)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <hr className="my-4 border-gray-300" />
            <p className="text-center font-medium">
              Total Bid Amount:{" "}
              <span className="text-blue-600">
                ${totalBidAmount.toFixed(2)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bids;
