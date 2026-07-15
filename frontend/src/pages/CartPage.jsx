import React from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CartItemCart from '../components/CartItemCart';

function CartPage() {
    const navigate=useNavigate();
    const {cartItems,totalAmount}=useSelector(state=>state.user)
  return (
    <div className='min-h-screen bg-[#fff9f6] flex justify-center p-6'>
      <div className='w-full max-w-[800px]'>
        <div className='flex items-center gap-[20px] mb-6'>
            <div className=' z-[10] ' onClick={()=>navigate("/home")}>
                <IoIosArrowRoundBack  size={35} className='text-[#ff4d2d] '/>    
            </div> 
            <h1 className='text-2xl font-bold text-start'>Your Cart</h1>
        </div>
        {cartItems?.length==0 ? (
            <p className='text-gray-500 text-lg text-center'>Your cart is Empty</p>
        ):(<>
            <div className='space-y-4'>
                {/* Cart Item page render */}
                {cartItems?.map((item,index)=>(
                    <CartItemCart data={item} key={index}/>
                ))}
            </div>
            {/* Total price */}
            <div className='mt-6 bg-white p-4 rounded-xl shadow flex justify-between items-center border'>
                <h1 className='text-lg font-semibold text-[#ff4d2d]'>Total Amount</h1>
                <span>₹ {totalAmount}</span>
            </div>
            <div className='mt-4 flex justify-end' onClick={()=>navigate("/checkOut")}>
                <button className='bg-[#ff4d2d] text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-[#e64526] transition'>Proceed to CheckOut</button>
            </div>
            </>
        )}
      </div>
    </div>
  )
}

export default CartPage
