import React, { use, useEffect, useState } from 'react'
import { AuthContext } from '../../AuthContext/AuthContext'
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const MyBids = () => {
  const { user } = use(AuthContext)
  const [bids, setBids] = useState([]);
  const axiosSecure = useAxiosSecure()



  // System 1
  useEffect(() => {
    axiosSecure.get(`bids?email=${user.email}`)
      .then(data => {
        setBids(data.data)
      })
  }, [user, axiosSecure])



  // System 2

  // useEffect(() => {
  //   if (user?.email) {
  //     fetch(`http://localhost:3000/bids?email=${user.email}`,{
  //       // JWT Headers
  //       headers: {
  //         authorization:`Bearer ${user.accessToken}`
  //       }
  //     })
  //       .then(res => res.json())
  //       .then(data => {
  //         setBids(data)
  //       })
  //   }
  // }, [user?.email])

  const handleDeleteBid = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`, {
          method: 'DELETE',
        })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
              });

              const remainingBids = bids.filter(bid => bid._id !== _id)
              setBids(remainingBids)
            }
          })

      }
    });
  }
  return (
    <div>
      {/* Bids Info */}
      <div className='p-5'>
        <h3 className='text-2xl font-bold'>Bids For This Products: <span className='text-primary'>{bids.length}</span></h3>

        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL NO</th>
                <th>Product</th>
                <th>Seller</th>
                <th>Bid Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {
                bids.map((bid, index) => <tr key={bid._id}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component" />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">Hart Hagerty</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    Zemlak, Daniel and Leannon
                    <br />
                    <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
                  </td>
                  <td>{bid.bid_price}</td>
                  <td>
                    {
                      bid.status === 'pending' ?
                        <div className="badge badge-warning">{bid.status}</div> :
                        <div className="badge badge-success">{bid.status}</div>
                    }
                  </td>
                  <th>
                    <button onClick={() => { handleDeleteBid(bid._id) }}
                      className='btn btn-outline btn-xs'>
                      Remove Bid
                    </button>
                  </th>
                </tr>)
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default MyBids