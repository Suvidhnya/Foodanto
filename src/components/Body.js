import RestroCard from "./RestroCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(
                "https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.1458004&lng=79.0881546&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
                {
                    headers: {
                        Accept: "application/json, text/plain, */*",
                        "User-Agent": "Mozilla/5.0",
                        Referer: "https://www.swiggy.com",
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP ${response.status} ${response.statusText}`);
            }

            const json = await response.json();
            console.log("Swiggy API response:", json);

            const cards = json?.data?.cards || [];
            const restaurants = cards
                .map((card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants)
                .find(Boolean);

            setListOfRestaurants(restaurants || []);
        } catch (fetchError) {
            console.error("Failed to fetch Swiggy data:", fetchError);
            setError(fetchError.message || "Unable to load restaurant data");
            setListOfRestaurants([]);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <Shimmer />;
    }

    if (error) {
        return (
            <div className="body">
                <div className="error-message">
                    <p>Unable to load restaurants.</p>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input type="text" className="search-box" />
                    <button>Search</button>
                </div>
                <button
                    className="filter-btn"
                    onClick={() => {
                        const filteredList = listOfRestaurants.filter(
                            (res) => res?.info?.avgRating > 4.5
                        );
                        setListOfRestaurants(filteredList);
                    }}
                >
                    Top Rated restaurant
                </button>
            </div>
            <div className="res-container">
                {listOfRestaurants?.map((restaurant) =>
                    restaurant?.info ? (
                        <RestroCard key={restaurant.info.id} resData={restaurant} />
                    ) : null
                )}
            </div>
        </div>
    );
};

export default Body;