import React, { useEffect } from 'react'
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setMyOrders, setUserData } from '../redux/userSlice';
import { setMyShopData } from '../redux/ownerSlice';

export default function useGetMyOrders() {
    const dispatch=useDispatch();
    const {userData}=useSelector(state=>state.user)
    useEffect(()=>{
        const fetchOrders =async ()=>{
        try{
           
            const result =await axios.get(`${serverUrl}/api/order/my-orders`,{withCredentials:true});
            // console.log(result);
            dispatch(setMyOrders(result.data));

            
        }
        catch(err){
            console.log(err);
        }
    }
    fetchOrders()

    },[userData])
}

