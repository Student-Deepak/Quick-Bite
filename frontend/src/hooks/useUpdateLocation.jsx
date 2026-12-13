// import React, { useEffect } from 'react'
// import axios from 'axios';
// import { serverUrl } from '../App';
// import { useDispatch, useSelector } from 'react-redux';
// import {  setCurrentAddress, setCurrentCity, setCurrentState, setUserData } from '../redux/userSlice';
// import { setAddress, setLocation } from '../redux/mapSlice';

// export default function useUpdateLocation() {
//     const dispatch=useDispatch();
//     const {userData}=useSelector(state=>state.user);

//     useEffect(() => {
//         if (!userData) return;
//         const watchId = navigator.geolocation.watchPosition((pos) => {
//             updateLocation(pos.coords.latitude, pos.coords.longitude);
//         });
//         return () => navigator.geolocation.clearWatch(watchId);
//     }, [userData]);
// }


import React, { useEffect } from 'react'
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';

export default function useUpdateLocation() {
    const { userData } = useSelector(state => state.user);

    const updateLocation = async (lat, lon) => {
        try {
            await axios.post(
                `${serverUrl}/api/user/update-location`,
                { lat, lon },
                { withCredentials: true }
            );
        } catch (error) {
            console.error("Failed to update location:", error);
        }
    };

    useEffect(() => {
        if (!userData) return;
        const watchId = navigator.geolocation.watchPosition((pos) => {
            updateLocation(pos.coords.latitude, pos.coords.longitude);
        });
        return () => navigator.geolocation.clearWatch(watchId);
    }, [userData]);
}