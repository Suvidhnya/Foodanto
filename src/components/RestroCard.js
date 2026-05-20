import { CDN_URL } from "../utils/constants";

const RestroCard = (props) => {
    const { resData } = props;
    return (
        <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
            <img
                className="res-logo"
                alt="res-logo"
                src={CDN_URL + resData.info.cloudinaryImageId}
            />

            <h3>{resData.info.name}</h3>
            <h4>{resData.info.cuisines?.join(", ")}</h4>
            <h4>{resData.info.avgRatingString || resData.info.avgRating} star</h4>
            <h4>{
                typeof resData.info.costForTwo === "number"
                    ? `${Math.round(resData.info.costForTwo / 100)} FOR TWO`
                    : resData.info.costForTwo
            }</h4>
            <h4>{resData.info.deliveryTime} minutes</h4>
        </div>
    );
};

export default RestroCard;