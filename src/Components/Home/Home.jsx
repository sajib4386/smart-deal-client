import React from 'react'
import LatestProducts from '../LatestProducts/LatestProducts'

const latestPromise = fetch('http://localhost:3000/latest-products').then(res => res.json());

const Home = () => {
    return (
        <div>
            <LatestProducts latestPromise={latestPromise}></LatestProducts>
        </div>
    )
}

export default Home