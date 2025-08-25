interface FoodTruck {
  locationid: number;
  Applicant: string;
  Address: string;
  Status: string;
  Latitude: number;
  Longitude: number;
  FoodItems: string;
}

/**
 * Food truck card component
 */
function FoodTruckCard({ truck }: { truck: FoodTruck }) {
  return (
    <div className="truck-card">
      <h4>{truck.Applicant}</h4>
      <p>{truck.Address}</p>
      <p>{truck.Status}</p>
      <p>{truck.FoodItems}</p>
    </div>
  );
}

export default FoodTruckCard;
