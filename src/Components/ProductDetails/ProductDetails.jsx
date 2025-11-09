import React, { use, useEffect, useRef, useState } from 'react'
import { useLoaderData } from 'react-router'
import { FaArrowLeft } from 'react-icons/fa';
import { AuthContext } from '../../AuthContext/AuthContext';
import Swal from 'sweetalert2';

const ProductDetails = () => {
    const { location, seller_contact, seller_name, status, _id: productId, title, email, image, usage, condition, description, price_min, price_max, created_at, seller_image } = useLoaderData();
    const bidModalRef = useRef(null)
    const { user } = use(AuthContext)
    const [bids, setBids] = useState([])

    // Bids Data Load
    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${productId}`, {
            // JWT Headers
            headers: {
                authorization: `Bearer ${user.accessToken}`
            }
        })
            .then(res => res.json())
            .then(data => {
                console.log('bids for this product', data)
                setBids(data)
            })
    }, [productId,user])

    // Modal Handler
    const handleBidModal = () => {
        bidModalRef.current.showModal()
    }

    const handleBidSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(productId, name, email, bid)

        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            bid_price: bid,
            status: 'pending',
        }

        fetch('http://localhost:3000/bids', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    bidModalRef.current.close();
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Your bid has been placed",
                        showConfirmButton: false,
                        timer: 1500
                    });

                    // Add the new bid to the UI/State
                    newBid.id = data.insertedId;
                    const newBids = [...bids, newBid]
                    newBids.sort((a, b) => b.bid_price - a.bid_price);
                    setBids(newBids)
                }

            })
    }

    return (

        // Product Info
        <div className='bg-gray-100 '>
            {/* Left Side */}
            <div className='flex gap-10 pt-10 items-center'>
                <div className='flex flex-col gap-6 w-1/2'>
                    <img src={image} alt="" className='max-w-full h-96 object-contain m-10 rounded-2xl' />
                    <div className='bg-white m-10 p-4 rounded-2xl'>
                        <h1 className='text-2xl font-bold'>Product Description</h1>
                        <div className='flex justify-between font-semibold mt-3'>
                            <p><span className='text-primary'>Condition:</span> {condition}</p>
                            <p><span className='text-primary'>Usage Time:</span> {usage}</p>
                        </div>
                        <div className='border-b-2 border-gray-400 mt-2'></div>
                        <p className='mt-2'>{description}</p>
                    </div>
                </div>
                {/* Right Side */}
                <div className='flex-1 space-y-3 mr-5'>
                    <div>
                        <p className='flex items-center gap-1'><FaArrowLeft /> Back To Products</p>
                        <h2 className='text-5xl font-black'>{title}</h2>
                    </div>
                    <div className='bg-white p-3 space-y-2 rounded-2xl'>
                        <p className='font-bold text-green-500'>${price_min} - {price_max}</p>
                        <p>Price Starts From</p>
                    </div>
                    <div className='bg-white p-3 space-y-2 rounded-2xl'>
                        <h2>Product Details</h2>
                        <p>Product ID: {productId}</p>
                        <p>Posted: {created_at}</p>
                    </div>

                    <div className='bg-white p-3 space-y-2 rounded-2xl'>
                        <h2>Seller Information</h2>
                        <div className='flex gap-2'>
                            <img src={seller_image} alt="" className='w-16 h-16 rounded-full' />
                            <div className='space-y-2'>
                                <h3>{seller_name}</h3>
                                <p>Creats by: {email}</p>
                            </div>
                        </div>
                        <p>Location: {location}</p>
                        <p>Contact: {seller_contact}</p>
                        <p>Status: <span className='bg-green-300 p-1 rounded-2xl'>{status}</span></p>
                    </div>
                    <button onClick={handleBidModal} className="btn-primary w-full p-3 rounded-2xl">I want Buy This Product</button>

                    {/* Open the modal using document.getElementById('ID').showModal() method */}
                    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Give the best offer!</h3>
                            <p className="py-4">Offer something seller can not resist</p>
                            <form onSubmit={handleBidSubmit}>
                                <fieldset className="fieldset">
                                    <label className="label">Name</label>
                                    <input type="text" className="input" name='name' readOnly defaultValue={user?.displayName} />
                                    <label className="label">Email</label>
                                    <input type="email" className="input" name='email' readOnly defaultValue={user?.email} />
                                    <label className="label">Bid</label>
                                    <input type="text" className="input" name='bid' placeholder='Your Bid' />
                                    <button className="btn btn-neutral mt-4">Please Your Bid</button>
                                </fieldset>
                            </form>
                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Close</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>

            {/* Bids Info */}
            <div className='p-5'>
                <h3 className='text-2xl font-bold'>Bids For This Products: <span className='text-primary'>{bids.length}</span></h3>

                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>Sl No </th>
                                <th>Product</th>
                                <th>Buyer</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {
                                bids.map((bid, index) => (
                                    <tr key={bid._id}>
                                        <th>{index + 1}</th>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img src={image} alt="Product" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{title}</div>
                                                    <div className="text-sm opacity-50">${price_min} - ${price_max}</div>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Buyer Info */}
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar placeholder">
                                                    <div className="bg-neutral text-neutral-content rounded-full w-12">
                                                        <span>{bid.buyer_name?.[0]?.toUpperCase()}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{bid.buyer_name}</div>
                                                    <div className="text-sm opacity-50">{bid.buyer_email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${bid.bid_price}</td>
                                        <th>
                                            <button className="btn btn-ghost btn-xs">details</button>
                                        </th>
                                    </tr>
                                ))
                            }
                        </tbody>


                    </table>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails
