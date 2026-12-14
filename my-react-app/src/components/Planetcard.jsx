
import React from "react";
import { useDispatch, useSelector } from "react-redux";

function PlanetCard({ name, icon, distance, type }) {
  const dispatch = useDispatch();

  // Get favorite planets from Redux
  const favorites = useSelector(
    (state) => state.favorites || []
  );

  const planet = {
    id: name,
    name,
    icon,
    distance,
    type,
  };

  const isFavorite = favorites.some(
    (item) => item.id === planet.id
  );

  // Add or remove planet from favorites
  const toggleFavorite = () => {
    dispatch({
      type: "favorites/toggleFavorite",
      payload: planet,
    });
  };

  return (
    <div className="planetCard">
      <div className="planetImage">{icon}</div>

      <div className="planetInfo">
        <strong>{name}</strong>
        <small>{type}</small>
        <span>{distance}</span>
      </div>

      <button onClick={toggleFavorite}>
        {isFavorite ? "★ Favorited" : "☆ Add Favorite"}
      </button>
    </div>
  );
}

export default PlanetCard;
