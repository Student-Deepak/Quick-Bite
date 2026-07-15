import React, { useEffect } from 'react'
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setShopsInMyCity, setUserData } from '../redux/userSlice';

export default function useGetShopByCity() {
    const dispatch=useDispatch();
    const {currentCity}=useSelector((state) => state.user)
    useEffect(()=>{
        const fetchShop =async ()=>{
        try{
           
            const result =await axios.get(`${serverUrl}/api/shop/get-by-city/${currentCity}`,{withCredentials:true});
            // console.log(result);
            dispatch(setShopsInMyCity(result.data));
            // console.log(result.data);
            
        }
        catch(err){
            console.log(err);
        }
    }
    fetchShop()

    },[currentCity])
}

