import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import FoodTruckList from "../components/FoodTruckList";

const mockData = [
    {
        locationid: 1,
        Applicant: "The Geez Freeze",
        Address: "3750 18TH ST",
        Status: "APPROVED",
        Latitude: 37.78,
        Longitude: -122.46,
        FoodItems: "Ice Cream",
    },
    {
        locationid: 2,
        Applicant: "Tasty Tacos",
        Address: "4000 Market St",
        Status: "EXPIRED",
        Latitude: 37.77,
        Longitude: -122.45,
        FoodItems: "Tacos",
    },
    {
        locationid: 3,
        Applicant: "Burger Bonanza",
        Address: "5000 Mission St",
        Status: "ISSUED",
        Latitude: 37.76,
        Longitude: -122.44,
        FoodItems: "Burgers",
    },
];

describe("FoodTruckList filtering", () => {
    it("filters by name search", () => {
        render(
            <FoodTruckList
                data={mockData}
                debouncedNameSearch="tasty"
                debouncedAddressSearch=""
                statusSearch={null}
                debouncedLatitude=""
                debouncedLongitude=""
            />
        );

        expect(screen.getByText("Tasty Tacos")).toBeInTheDocument();
        expect(screen.queryByText("The Geez Freeze")).not.toBeInTheDocument();
    });

    it("filters by address search", () => {
        render(
            <FoodTruckList
                data={mockData}
                debouncedNameSearch=""
                debouncedAddressSearch="mission"
                statusSearch={null}
                debouncedLatitude=""
                debouncedLongitude=""
            />
        );

        expect(screen.getByText("Burger Bonanza")).toBeInTheDocument();
        expect(screen.queryByText("The Geez Freeze")).not.toBeInTheDocument();
    });

    it("filters by status", () => {
        render(
            <FoodTruckList
                data={mockData}
                debouncedNameSearch=""
                debouncedAddressSearch=""
                statusSearch="APPROVED"
                debouncedLatitude=""
                debouncedLongitude=""
            />
        );

        expect(screen.getByText("The Geez Freeze")).toBeInTheDocument();
        expect(screen.queryByText("Tasty Tacos")).not.toBeInTheDocument();
    });

    it("filters by nearest location", () => {
        render(
            <FoodTruckList
                data={mockData}
                debouncedNameSearch=""
                debouncedAddressSearch=""
                statusSearch={null}
                debouncedLatitude="37.765"
                debouncedLongitude="-122.445"
            />
        );

        // should sort by distance and pick top 5 (all 3 here)
        const trucks = screen.getAllByRole("heading", { level: 4 });
        expect(trucks[0].textContent).toBe("Burger Bonanza"); // closest
        expect(trucks[1].textContent).toBe("Tasty Tacos");
        expect(trucks[2].textContent).toBe("The Geez Freeze");
    });
});
