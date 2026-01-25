const ResturantCard = ({ resData }) => {
  const {
    id,
    name,
    cuisine,
    rating,
    deliveryTime,
    image,
    costForTwo,
    location,
  } = resData ?? {};
  return (
    <div className="res-card">
      <img className="res-img" src={image} />
      <h3>{name}</h3>
      <h4>{cuisine?.join(", ")}</h4>
      <h4>{rating}</h4>
      <h4>{deliveryTime}</h4>
      <h4>{costForTwo}</h4>
      <h4>{location}</h4>
    </div>
  );
};

export default ResturantCard;
