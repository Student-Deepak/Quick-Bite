import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosArrowRoundBack, IoIosSearch } from "react-icons/io";
import { TbCurrentLocation } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"; 
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useState } from "react";
import {setAddress, setLocation} from '../redux/mapSlice'
import axios from "axios";
import { useEffect } from "react";
import { MdDeliveryDining } from "react-icons/md";
import { FaMobileAlt } from "react-icons/fa";
import { FaRegCreditCard } from "react-icons/fa6";
import { serverUrl } from '../App';
import { addMyOrder } from "../redux/userSlice";

function RecenterMap({location}){
  if(location.lat && location.lon){
    const map=useMap()
    map.setView([location.lat,location.lon],16,{animate:true})
  }
  return null;
}

function CheckOut() {
  const navigate=useNavigate()
   const apiKey=import.meta.env.VITE_GEOAPIKEY;
  const { location, address } = useSelector((state) => state.map);
  const [addressInput,setAddressInput]=useState('')
  const {cartItems,totalAmount}=useSelector(state=>state.user)

  const deliveryFee=totalAmount>500? 0:40;
  const amountWithDeliveryFee=totalAmount+deliveryFee;

  const [paymentMethod,setPaymentMethod]=useState("cod")
  const dispatch=useDispatch()
  // Fallback coordinates prevent Leaflet from crashing if location is initially null
  const defaultCenter = [28.6139, 77.2090]; // Example: New Delhi
  const mapCenter = location?.lat && location?.lon 
    ? [location.lat, location.lon] 
    : defaultCenter;

  
  const onDragEnd=(e)=>{
    // console.log(e);
    const {lat,lng}=e.target._latlng;
    dispatch(setLocation({lat,lon:lng}));
    getAddressByLatLng(lat,lng)
  }
  const getCurrentLocation=()=>{
      navigator.geolocation.getCurrentPosition(async (position)=>{
            // console.log(position);
            const latitude=position.coords.latitude;
            const longitude=position.coords.longitude;
            dispatch(setLocation({lat:latitude,lon:longitude}))
            getAddressByLatLng(latitude,longitude)
      })
  }

  const getAddressByLatLng=async(lat,lng)=>{
    try {
       
       const result = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&format=json&apiKey=${apiKey}`);
      //  console.log(result?.data?.results[0].address_line2)
      dispatch(setAddress(result?.data?.results[0].address_line2))

    } catch (error) {
      console.log(error);
    }
  }


  const getLatLngByAddress=async ()=>{
    try {
      const result=await axios.get(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(addressInput)}&apiKey=${apiKey}`)
      // console.log(result);
      const {lat,lon}=result.data.features[0].properties;
      dispatch(setLocation({lat,lon}))

    } catch (error) {
      console.log(error);
    }
  }

  const handlePlaceOrder=async ()=>{
    try {
      const result = await axios.post(`${serverUrl}/api/order/place-order`,{
        paymentMethod,
        deliveryAddress:{
          text:addressInput,
          latitude:location.lat,
          longitude:location.lon,
        },
        totalAmount,
        cartItems
      },{withCredentials:true})
      dispatch(addMyOrder(result.data))
      // console.log(result.data);
      navigate("/order-placed")
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    setAddressInput(address)
  },[address])

  return (
    <div className="min-h-screen bg-[#fff9f6] flex items-center justify-center p-6 relative">
      <div 
        className="absolute top-[20px] left-[20px] z-10 cursor-pointer" 
        onClick={() => navigate("/home")}
      >
        <IoIosArrowRoundBack size={35} className="text-[#ff4d2d]" />
      </div>
      
      <div className="w-full max-w-[900px] bg-white rounded-2xl shadow-xl p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">CheckOut</h1>

        {/* Location section */}
        <section>
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2 text-gray-800">
            <FaLocationDot className="text-[#ff4d2d]" /> Delivery Location
          </h2>
          <div className="flex gap-2 mb-3">
            <input 
              type="text" 
              className="flex-1 border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4d2d]" 
              placeholder="Enter your delivery Address"
              value={addressInput} onChange={()=>setAddressInput(e.target.value)}
            />
            <button className="bg-[#ff4d2d] hover:bg-[#e64526] text-white px-3 py-2 rounded-lg flex items-center justify-center transition-colors" onClick={getLatLngByAddress()}>
              <IoIosSearch size={17} />
            </button>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center justify-center transition-colors" onClick={getCurrentLocation()}>
              <TbCurrentLocation size={17} />
            </button>
          </div>
          
          {/* map */}
          <div className="rounded-xl border overflow-hidden">
            <div className="h-64 w-full flex items-center justify-center bg-gray-100">
              {/* Only render MapContainer if we have coordinates to avoid rendering issues */}
              {mapCenter && (
                <MapContainer 
                  className="w-full h-full z-0" 
                  center={mapCenter} 
                  zoom={16}
                >
                  <TileLayer 
                    attribution='&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' 
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
                  />
                  <RecenterMap location={location}/>
                  <Marker position={[location?.lat,location?.lon]} draggable eventHandlers={{dragend:onDragEnd}}/>
                </MapContainer>
              )}
            </div>
          </div>
        </section>

        {/* payment section */}
        <section>
          <h2 className="text-lg font-semibold mb-3 text-gray-800">Payment Method</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gep-4">
            <div className={`flex items-center gep-3 rounded-xl border p-4 text-left treansition ${paymentMethod==="cod" ? "border-[#ff4d2d] bg-orange-50 shadow" : "border-gray-200 hover:border-gray-300"}`} onClick={()=>setPaymentMethod("cod")}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100"><MdDeliveryDining  className="text-green-600 text-xl"/></span>
              <div>
                <p className="font-medium text-gray-800">Cash On Delivery</p>
                <p className="text-xs text-gray-500">Pay when your food arrives</p>
              </div>
            </div>
            <div className={`flex items-center gep-3 rounded-xl border p-4 text-left treansition ${paymentMethod==="online" ? "border-[#ff4d2d] bg-orange-50 shadow" : "border-gray-200 hover:border-gray-300"}`} onClick={()=>setPaymentMethod("online")}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-purple-100"><FaMobileAlt className="text-purple-700 text-lg"/></span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100"><FaRegCreditCard className="text-blue-700 text-lg" /></span>
              <div>
                <p className="font-medium text-gray-800 ">UPI / Credit / Debit Card</p>
                <p className="text-xs text-gray-500">Pay Securely Online</p>
              </div>
            </div>
          </div>
         
        </section>

        {/* order summary section  */}
        <section>
          <h2 className="text-lg font-semibold mb-3 text-gray-800">Order Summary</h2>
          <div className="rounded-xl border bg-gray-50 p-4 space-y-2">
              {cartItems.map((item,index)=>(
                <div key={index} className="flex justify-between text-sm text-gray-700">
                  <span>{itemname} X {item.quantity}</span>
                  <span>{item.price * item.quantity}</span>
                </div>
              ))}
              <hr className="border-gray-200 my-2"/>
              <div className="flex justify-between font-medium text-gray-800">
                <span>
                  Subtotal
                </span>
                <span>{totalAmount}</span>
                
              </div>
              <div  className="flex justify-between font-medium text-gray-700">
                <span>Delivery Fee</span>
                <span>{deliveryFee==0?"Free":deliveryFee}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#ff4d2d] pt-2">
                <span>Total</span>
                <span>{amountWithDeliveryFee}</span>
              </div>
          </div>
        </section>
        <button className="w-full bg-[#ff4d2d] hover:bg-[#d54526] text-white py-3 rounded-xl font-semibold" onClick={handlePlaceOrder}>{paymentMethod=="cod" ? "Place Order": "Pay & Place Order"}</button>
      </div>
    </div>
  );
}

export default CheckOut;