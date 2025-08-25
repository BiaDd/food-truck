import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import FoodTruckList from "./components/FoodTruckList";

interface FoodTruck {
  locationid: number;
  Applicant: string;
  Address: string;
  Status: string;
  Latitude: number;
  Longitude: number;
  FoodItems: string;
}

function useDebounce(value: string, delay: number) {
  const [debouncedVal, setDebouncedVal] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedVal(value), delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedVal;
}

function App() {
  const [nameSearchString, setNameSearchString] = useState("");
  const [addressSearchString, setAddressSearchString] = useState("");
  const [statusSearch, setStatusSearch] = useState<string | null>(null);
  const [data, setData] = useState<FoodTruck[]>([]);
  const [longitude, setLongitude] = useState("");
  const [latitude, setLatitude] = useState("");

  // ✅ debounce stays in App
  const debouncedNameSearch = useDebounce(nameSearchString, 500);
  const debouncedAddressSearch = useDebounce(addressSearchString, 500);
  const debouncedLatitude = useDebounce(latitude, 500);
  const debouncedLongitude = useDebounce(longitude, 500);

  useEffect(() => {
    fetch("/Mobile_Food_Facility_Permit.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  return (
    <>
      <h1>Food Trucks</h1>
      <img className="food-truck-image" src="food-truck.PNG" />
      <SearchBar
        nameSearchString={nameSearchString}
        addressSearchString={addressSearchString}
        statusSearch={statusSearch}
        longitude={longitude}
        latitude={latitude}
        setNameSearchString={setNameSearchString}
        setAddressSearchString={setAddressSearchString}
        setStatusSearch={setStatusSearch}
        setLongitude={setLongitude}
        setLatitude={setLatitude}
      />
      <FoodTruckList
        data={data}
        debouncedNameSearch={debouncedNameSearch}
        debouncedAddressSearch={debouncedAddressSearch}
        statusSearch={statusSearch}
        debouncedLatitude={debouncedLatitude}
        debouncedLongitude={debouncedLongitude}
      />
    </>
  );
}

export default App;
