import FoodTruckCard from "./FoodTruckCard";

interface FoodTruck {
  locationid: number;
  Applicant: string;
  Address: string;
  Status: string;
  Latitude: number;
  Longitude: number;
  FoodItems: string;
}

interface Props {
  data: FoodTruck[];
  debouncedNameSearch: string;
  debouncedAddressSearch: string;
  statusSearch: string | null;
  debouncedLatitude: string;
  debouncedLongitude: string;
}

/**
 * Calculate the euclidian distance between two points
 * @param x1 
 * @param y1 
 * @param x2 
 * @param y2 
 * @returns Euclidian distance
 */
function calculateEuclidianDistance(x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Food truck list component
 */
function FoodTruckList({
  data,
  debouncedNameSearch,
  debouncedAddressSearch,
  statusSearch,
  debouncedLatitude,
  debouncedLongitude,
}: Props) {
  let trucksToShow = data;

  trucksToShow = trucksToShow.filter((truck) =>
    truck.Applicant.toLowerCase().includes(debouncedNameSearch.toLowerCase())
  );

  trucksToShow = trucksToShow.filter((truck) =>
    truck.Address.toLowerCase().includes(debouncedAddressSearch.toLowerCase())
  );

  if (statusSearch) {
    trucksToShow = trucksToShow.filter((truck) => truck.Status === statusSearch);
  }

  if (debouncedLongitude && debouncedLatitude) {
    const lon = Number(debouncedLongitude);
    const lat = Number(debouncedLatitude);
    trucksToShow = trucksToShow
      .sort(
        (a, b) =>
          calculateEuclidianDistance(lon, lat, a.Longitude, a.Latitude) -
          calculateEuclidianDistance(lon, lat, b.Longitude, b.Latitude)
      )
      .slice(0, 5);
  }

  return (
    <div>
      {trucksToShow.map((truck) => (
        <FoodTruckCard key={truck.locationid} truck={truck} />
      ))}
    </div>
  );
}

export default FoodTruckList;
