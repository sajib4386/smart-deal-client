import React, { use } from 'react'
import Product from '../Product/Product'

const LatestProducts = ({ latestPromise }) => {
    const products = use(latestPromise)
    console.log(products)
    return (
        <div className='mt-10'>
            <h1 className="text-5xl text-center mb-5">Recent <span>Products</span></h1>
            <div className='grid md:grid-cols-2 lg:grid-cols-3'>
                {
                    products.map(product => <Product key={product._id} product={product} />)
                }
            </div>
        </div>
    )
}

export default LatestProducts