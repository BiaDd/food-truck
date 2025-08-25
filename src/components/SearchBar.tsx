
const statusOptions = ["APPROVED", "REQUESTED", "EXPIRED", "ISSUED", "SUSPEND"];

interface Props {
    nameSearchString: string;
    addressSearchString: string;
    statusSearch: string | null;
    longitude: string;
    latitude: string;
    setNameSearchString: (val: string) => void;
    setAddressSearchString: (val: string) => void;
    setStatusSearch: (val: string | null) => void;
    setLongitude: (val: string) => void;
    setLatitude: (val: string) => void;
}

/**
 * Search bar component
 */
function SearchBar({
    nameSearchString,
    addressSearchString,
    statusSearch,
    longitude,
    latitude,
    setNameSearchString,
    setAddressSearchString,
    setStatusSearch,
    setLongitude,
    setLatitude,
}: Props) {
    return (
        <div className="search-section">
            <h3>Search</h3>

            <label htmlFor="name-search">Name: </label>
            <input
                id="name-search"
                value={nameSearchString}
                onChange={(e) => setNameSearchString(e.target.value)}
                placeholder="The Geez Freeze"
            />

            <label htmlFor="address-search">Street: </label>
            <input
                id="address-search"
                value={addressSearchString}
                onChange={(e) => setAddressSearchString(e.target.value)}
                placeholder="3750 18TH ST"
            />

            <label htmlFor="status-search">Status: </label>
            <select
                id="status-search"
                value={statusSearch ?? ""}
                onChange={(e) => setStatusSearch(e.target.value || null)}
            >
                {statusOptions.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>

            <div className="location-search">
                <label htmlFor="longitude-search">Longitude: </label>
                <input
                    id="longitude-search"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="37.78100494011524"
                />

                <label htmlFor="latitude-search">Latitude: </label>
                <input
                    id="latitude-search"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="-122.46779285800882"
                />
            </div>
        </div>
    );
}

export default SearchBar;
