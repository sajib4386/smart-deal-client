import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CreateProduct = () => {

    // Ekhane use & AuthContext Custom Hook e niye ana hoyeche 
    const { user } = useAuth()
    const axiosSecure = useAxiosSecure()

    const handleCreateProduct = (e) => {
        e.preventDefault();

        const title = e.target.title.value;
        const image = e.target.image.value;
        const price_min = e.target.price_min.value;
        const price_max = e.target.price_max.value;

        const newProduct = { title, image, price_min, price_max };

        axiosSecure.post('/products', newProduct)
            .then(data => {
                console.log(data.data)
                if (data.data.insertedId) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Your product has been created",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    e.target.reset()
                }
            })

    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
            <div className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-8">
                <button className="text-gray-500 flex items-center gap-1 text-sm mb-4 hover:text-gray-700">
                    <FaArrowLeft /> Back To Products
                </button>

                <h2 className="text-3xl font-semibold text-center mb-6">
                    Create <span className="text-purple-600 font-bold">A Product</span>
                </h2>

                <form onSubmit={handleCreateProduct} className="space-y-5">
                    {/* Title & Category */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="title"
                            placeholder="Your Product Title"
                            className="border rounded-lg p-3 w-full"
                        />
                        <select className="border rounded-lg p-3 w-full">
                            <option value="">Select a Category</option>
                            <option value="electronics">Electronics</option>
                            <option value="furniture">Furniture</option>
                            <option value="vehicles">Vehicles</option>
                            <option value="fashion">Fashion</option>
                            <option value="others">Others</option>
                        </select>
                    </div>

                    {/* Price Range */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="number"
                            name="price_min"
                            placeholder="Min Price You want to Sale ($)"
                            className="border rounded-lg p-3 w-full"
                        />
                        <input
                            type="number"
                            name="price_max"
                            placeholder="Max Price You want to Sale ($)"
                            className="border rounded-lg p-3 w-full"
                        />
                    </div>

                    {/* Condition & Usage */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-6">
                            <label className="flex items-center space-x-2">
                                <input type="radio" name="condition" />
                                <span>Brand New</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="radio" name="condition" />
                                <span>Used</span>
                            </label>
                        </div>
                        <input
                            type="text"
                            placeholder="Use Time"
                            className="border rounded-lg p-3 w-full"
                        />
                    </div>

                    {/* Image URL */}
                    <input
                        type="url"
                        name="image"
                        placeholder="Your Product Image URL"
                        className="border rounded-lg p-3 w-full"
                    />

                    {/* Seller Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Seller Name"
                            className="border rounded-lg p-3 w-full"
                        />
                        <input
                            type="email"
                            placeholder="Seller Email"
                            className="border rounded-lg p-3 w-full"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="tel"
                            placeholder="Seller Contact"
                            className="border rounded-lg p-3 w-full"
                        />
                        <input
                            type="url"
                            placeholder="Seller Image URL"
                            className="border rounded-lg p-3 w-full"
                        />
                    </div>

                    {/* Location */}
                    <input
                        type="text"
                        placeholder="City, Country"
                        className="border rounded-lg p-3 w-full"
                    />

                    {/* Description */}
                    <textarea
                        placeholder="Simple Description about your Product"
                        className="border rounded-lg p-3 w-full h-24 resize-none"
                    ></textarea>

                    {/* Button */}
                    <button
                        type="submit"
                        className="bg-purple-600 text-white w-full py-3 rounded-xl font-medium hover:bg-purple-700 transition"
                    >
                        Create A Product
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateProduct;
