import React, { useState } from "react";

export default function UserForm() {

    const [formData, setFormData] = useState({
        name : "",
        bhk: "",
        location: ""
    });

    const [properties, setProperties] = useState([]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/house-estimate",
                {
                    name : formData.name,
                    bhk: formData.bhk,
                    location: formData.location
                }
            );

            console.log("API Response:", response.data);

            setProperties([response.data]);

        } catch (error) {
            console.error("API Error:", error);
        }
    };

    return (
        <div className="card bg-secondary text-white mb-4">
            <div className="card-body">

                <h4 className="mb-3">Property Search</h4>

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <input type="text" name="name" className="form-control" placeholder="Name"
                                onChange={handleChange} />
                        </div>

                        {/* BHK */}
                        <div className="col-md-4 mb-3">
                            <select
                                name="bhk"
                                className="form-select"
                                onChange={handleChange}
                            >
                                <option value="">Property Type</option>
                                <option value="1bhk">1 BHK</option>
                                <option value="2bhk">2 BHK</option>
                                <option value="villa">Villa</option>
                                <option value="apartment">Apartment</option>
                                <option value="penthouse">Penthouse</option>
                                <option value="studio">Studio Apartment</option>
                                <option value="duplex">Duplex</option>
                                <option value="independent-house">Independent House</option>
                                <option value="farmhouse">Farmhouse</option>
                                <option value="plot">Residential Plot</option>
                                <option value="commercial">Commercial Property</option>
                                <option value="office">Office Space</option>
                                <option value="shop">Shop / Retail</option>
                            </select>
                        </div>

                        {/* Location */}
                        <div className="col-md-4 mb-3">
                            <input
                                type="text"
                                name="location"
                                className="form-control"
                                placeholder="Enter Location (e.g. Jodhpur)"
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <button className="btn btn-primary w-30 mx-auto">
                        Search Property
                    </button>

                </form>

            </div>
        </div>
    );
}