import React from 'react'
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { image, title, price_min, price_max, _id } = product;


    return (
        <div className="card bg-base-100 shadow-sm">
            <figure className="p-5 w-auto h-96">
                <img
                    src={image}
                    alt="Shoes"
                    className="rounded-xl" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>${price_min}-{price_max}</p>
                <div className="card-actions">
                    <Link to={`/product-details/${_id}`} className="btn btn-primary w-full">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Product