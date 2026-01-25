import ResturantCard from "./ResturantCard";
import { useState } from "react";
import resList from "../utils/mockData";

const Body = () => {
  const [listRes, setListRes] = useState(resList);
  console.log(listRes);
  return (
    <div className="body">
      <div className="filter">
        <button
          onClick={() => {
            const filterList = listRes.restaurants.filter(
              (res) => res.rating > 4
            );
            setListRes(filterList);
          }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="search">Search</div>
      <div className="res-container">
        {listRes.restaurants.map((res) => (
          <ResturantCard key={res.id} resData={res} />
        ))}
      </div>
    </div>
  );
};

export default Body;
