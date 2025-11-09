import React, { use } from 'react'
import { AuthContext } from '../AuthContext/AuthContext'

// Custom Hook

const useAuth = () => {
  const authInfo = use(AuthContext)
  return authInfo;
}

export default useAuth