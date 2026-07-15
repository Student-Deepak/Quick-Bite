import React from 'react'
import { useSelector } from 'react-redux'
import UserDashBoard from '../components/UserDashBoard.jsx'
import OwnerDashBoard from '../components/OwnerDashBoard.jsx'
import DeliveryBoy from '../components/DeliveryBoy.jsx'

export default function Home() {
    const { userData } = useSelector((State) => State.user);

  return (
      <div>
        {/* <div  className='w-[100vw] min-h-[100vh] pt-[100px] flex flex-col items-center bg-[#fff9f6]'> */}
        
        {userData?.role=="user" && <UserDashBoard/>}
        {userData?.role=="owner" && <OwnerDashBoard/>}
        {userData?.role=="deliveryBoy" && <DeliveryBoy/>}
      
    </div>
  )
}
