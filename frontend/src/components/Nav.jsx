import React, { useEffect, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { RxCross1 } from "react-icons/rx";
import { serverUrl } from "../App";
import { setSearchItems, setUserData } from "../redux/userSlice";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import { LuReceipt } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

function Nav() {
  const { userData,currentCity,cartItems } = useSelector((State) => State.user);
  const [showInfo, setShowInfo] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const dispatch=useDispatch();
  const {myShopData}=useSelector(state=>state.user);
  const navigate=useNavigate()
  const [query,setQuery] = useState("")
  const handleLogOut= async ()=>{
    try{
        const result=await axios.get(`${serverUrl}/api/auth/signout`,{withCredentials:true});
        dispatch(setUserData(null));
    }
    catch(err){
        console.log(err);
    }
  }

  
  const handleSearchItems = async (query)=>{
    try {
      const result = await axios.get(`${serverUrl}/api/item/search-items?query=${query}&city=${currentCity}`,{withCredentials:true})
      // console.log(result.data)
      dispatch(setSearchItems(result.data))
      
    } catch (error) {
     console.log(error) 
    }
  }
  useEffect(()=>{
    if(query){
      handleSearchItems(query)
    }
    else{
      dispatch(setSearchItems(null))
    }
  },[query])
  
  return (
    <div className="w-full h-[80px] flex items-center justify-between md:justify-center gap-[30px] px-[20px] fixed top-0 z-[9999] bg-[#fff9f6] overflow-visible">
      {showSearch && userData.role=="user" && (
        <div className="md:hidden w-[90%] h-[70px] fixed top-[80px] left-[5%] bg-white shadow-xl rounded-lg flex items-center gap-[20px]">
          <div className="flex items-center w-[30%] overflow-hidden gap-[10px] px-[10px] border-r-[2px] border-gray-400">
            <FaLocationDot className="text-[#ff4d2d]" size={25} />
            <div className="w-[80%] truncate text-gray-600">{currentCity}</div>
          </div>
          <div className="w-[80%] flex items-center gap-[10px] ">
            <IoIosSearch className="text-[#ff4d2d]" size={25} />
            <input
              type="text"
              placeholder="search delicious food..."
              className="px-[10px] text-gray-700 outline-0 w-full"
              onChange={(e)=>setQuery(e.target.value)}
              value={query}
            />
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-2 text-[#ff4d2d]">Quick Bite</h1>

      {/* search */}
      {userData.role=="user" &&
      <div className="md:w-[60%] lg:w-[40%] h-[70px] bg-white shadow-xl rounded-lg hidden md:flex items-center gap-[20px]">
        <div className="flex items-center w-[30%] overflow-hidden gap-[10px] px-[10px] border-r-[2px] border-gray-400">
          <FaLocationDot className="text-[#ff4d2d]" size={25} />
          <div className="w-[80%] truncate text-gray-600">{currentCity}</div>
        </div>
        <div className="w-[80%] flex items-center gap-[10px] ">
          <IoIosSearch className="text-[#ff4d2d]" size={25} />
          <input
            type="text"
            placeholder="search delicious food..."
            className="px-[10px] text-gray-700 outline-0 w-full"
            onChange={(e)=>setQuery(e.target.value)}
            value={query}
          />
        </div>
      </div>
}

      {/* cart */}
      <div className="flex items-center gap-4">
        {userData.role=="user" &&
        (showSearch ? (<RxCross1 className="text-[#ff4d2d] md:hidden" onClick={()=>setShowSearch(false)} size={25}/>):( <IoIosSearch className="text-[#ff4d2d] md:hidden" size={25}  onClick={()=>setShowSearch(true)}/>))
}

        {userData.role=="owner" ? 
          (<>
          {/* {myShopData &&  */}
          <>
            <button className="hidden md:flex items-center gap-1 p-2 cursor-pointer rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d]" onClick={()=>navigate("/add-item")}>
              <FaPlus size={20} />
              <span>Add Food Item</span>
            </button>

            <button className="md:hidden flex items-center gap-1 p-2 cursor-pointer rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d]" onClick={()=>navigate("/add-item")}>
              <FaPlus size={20} />
            </button>
            </>
{/* } */}
            <div className="hidden md:flex items-center gap-2 cursor-pointer relative px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] font-medium"  onClick={()=>navigate("/my-orders")}>
              <LuReceipt size={20} />
              <span>My Orders</span>
              <span className="absolute -right-2 -top-2 text-xs font-bold text-white bg-[#ff4d2d] rounded-full px-[6px] py-[1px]">0</span>
            </div>
            

            <div className="md:hidden flex items-center gap-2 cursor-pointer relative px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] font-medium"  onClick={()=>navigate("/my-orders")}>
              <LuReceipt size={25} />
              <span className="absolute -right-2 -top-2 text-xs font-bold text-white bg-[#ff4d2d] rounded-full px-[6px] py-[1px]">0</span>
            </div>
          </>): (
            <>
            {userData.role=="user" &&
        <div className="relative cursor-pinter" onClick={()=>navigate("/cart")}>
          <IoCartOutline size={25} className="text-[#ff4d2d]" />
          <span className="absolute right-[-9px] top-[-12px] text-[#ff4d2d]">
            {cartItems.length}
          </span>
       </div>
        }
        <button className="hidden md:block px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] text-sm font-medium" onClick={()=>navigate("/my-orders")}>
          My Orders
        </button>
          
            </>
          )
        }

       

        <div
          className="w-[40px] h-[40px] rounded-full flex items-center justify-center bg-[#ff4d2d] text-white text-[18px] shadow-xl font-semibold cursor-pointer"
          onClick={() => setShowInfo((prev) => !prev)}
        >
          {userData?.fullName.slice(0, 1)}
        </div>
        {showInfo && (
          <div className={`fixed top-[80px] right-[10px] ${userData.role=="deliveryBoy"?"md:right-[20%] lg:right-[45%]":"md:right-[10%] lg:right-[25%]"}  w-[180px] bg-white shadow-2xl rounded-xl p-[20px] flex flex-col gap-[10px] z-[9999]`}>
            <div className="text-[17px] font-semibold cursor-pointer">
              {userData.fullName}
            </div>
            {userData.role=="user" && 
            <div className="md:hidden text-[#ff4d2d] font-semibold cursor-pointer"  onClick={()=>navigate("/my-orders")}>
              My Orders
            </div>
            }
            <div className="text-[#ff4d2d] font-semi-bold cursor-pointer" onClick={handleLogOut}>   
              Log Out
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Nav;
