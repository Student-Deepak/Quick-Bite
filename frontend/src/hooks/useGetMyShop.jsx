import React, { useEffect } from 'react'
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import { setMyShopData } from '../redux/ownerSlice';

export default function useGetMyShop() {
    const dispatch=useDispatch();
    const {userData}=useSelector(state=>state.user)
    useEffect(()=>{
        const fetchShop =async ()=>{
        try{
           
            const result =await axios.get(`${serverUrl}/api/shop/get-my`,{withCredentials:true});
            // console.log(result);
            dispatch(setMyShopData(result.data));

            
        }
        catch(err){
            console.log(err);
        }
    }
    fetchShop()

    },[userData])
}

