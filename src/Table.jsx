import React from 'react'

export default function Table({ properties }) {
    const dummyProperties = [
        {
            city: "Jodhpur",
            location: "Sardarpura",
            bhk: 3,
            estimated_price_range_inr: {
                min: 4500000,
                max: 9000000
            },
            nearby_facilities: ["School", "Hospital", "Shopping Mall", "Park"],
            investment_rating: "medium",
            image: "https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/neopolis_web_banner_slider_2026.jpg-1773057773.jpeg"
        }
    ];

    const displayData = properties.length > 0 ? properties : dummyProperties;
    return (
        <div className="container mt-4">

            <h4 className="mb-4 text-white">Property List</h4>

            <div className="row">

                {displayData.map((item, index) => (

                    <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={index}>

                        <div className="card bg-dark text-white shadow h-100">

                            {/* Property Image */}
                            <img
                                src={item.image}
                                className="card-img-top"
                                alt="property"
                            />

                            <div className="card-body">

                                {/* Title */}
                                <h5 className="card-title">
                                    {item.bhk} BHK Property
                                </h5>

                                {/* Location */}
                                <p className="card-text mb-1">
                                    📍 <strong>{item.location}, {item.city}</strong>
                                </p>

                                {/* Price Range */}
                                <p className="card-text mb-1">
                                    💰 ₹{item.estimated_price_range_inr.min.toLocaleString()} - ₹{item.estimated_price_range_inr.max.toLocaleString()}
                                </p>

                                {/* Investment Rating */}
                                <p className="card-text mb-1">
                                    ⭐ Investment Rating: {item.investment_rating}
                                </p>

                                {/* Nearby Facilities */}
                                <p className="card-text">
                                    🏫 Nearby: {item.nearby_facilities.join(", ")}
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}
