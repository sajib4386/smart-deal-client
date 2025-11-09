import React, { use } from 'react'
import { Link, NavLink } from 'react-router'
import { AuthContext } from '../../AuthContext/AuthContext'

const NavBar = () => {
    const { user, signOutUser } = use(AuthContext)

    const handleSignOUt = () => {
        signOutUser()
            .then(() => {
                alert("Sign Out Successfully")
            })
            .catch((error) => {
                console.log(error)
            })
    }
    const links = <>
        <li className=' text-xl font-semibold'><NavLink to="/">Home</NavLink></li>
        <li className=' text-xl font-semibold'><NavLink to="/allproducts">All Products</NavLink></li>

        {
            user && <>
                <li className=' text-xl font-semibold'><NavLink to="/myproducts">My Products</NavLink></li>
                <li className=' text-xl font-semibold'><NavLink to="/mybids">My Bids</NavLink></li>
                <li className=' text-xl font-semibold'><NavLink to="/createproduct">Create Product</NavLink></li>
            </>
        }
    </>

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-2xl font-bold gap-0">Smart<span className='text-[#632EE3]'>Deals</span></a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-2 text-xl font-semibold">
                {
                    user ?
                        <button onClick={handleSignOUt} className='btn btn-primary text-xl'>Sign Out</button> :
                        <>
                            <Link to="/register" className='btn btn-primary text-xl'>Register</Link>
                            <Link to="/login"  className='btn btn-primary text-xl'>Login</Link>
                        </>

                }

            </div>
        </div>
    )
}

export default NavBar