import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import useGetCurrentUser from './hooks/useGetCurrentUser';
import { useSelector } from 'react-redux';
import Home from './pages/Home';
import useGetCity from './hooks/useGetCity';
import useGetMyShop from './hooks/useGetMyShop';
import CreateEditShop from './pages/CreateEditShop';
import AddItem from './pages/AddItem';
import EditItem from './pages/EditItem';
import useGetShopByCity from './hooks/useGetShopByCity';
import useGetItemsByCity from './hooks/useGetItemsByCity';
import CartPage from './pages/CartPage';
import CheckOut from './pages/CheckOut';
import OrderPlaced from './pages/OrderPlaced';
import MyOrders from './pages/MyOrders';
import useGetMyOrders from './hooks/useGetMyOrders';
import useUpdateLocation from './hooks/useUpdateLocation';
import TrackOrderPage from './pages/TrackOrderPage';
import Shop from './pages/Shop';

export const serverUrl="http://localhost:8000";


const App = () => {
  useGetCurrentUser();
  useGetCity();
  useGetMyShop();
  useGetShopByCity();
  useGetItemsByCity();
  useGetMyOrders();
  useUpdateLocation();
  const {userData}=useSelector(State=>State.user);
  // CartPage();
  return (
    <Routes>
      <Route path="/" element={<Navigate to={userData ? "/home" : "/signin"}/>}/>
      <Route path="/signup" element={!userData ? <SignUp/> : <Navigate to={"/home"}/>}/>
      <Route path="/signin" element={!userData ? <SignIn/> : <Navigate to={"/home"}/>}/>
      <Route path="/forgot-password" element={!userData ? <ForgotPassword/> : <Navigate to={"/home"}/>}/>
      <Route path="/home" element={userData ? <Home/> : <Navigate to ={"/signin"}/>}/>
      {/* <Route path='/signout'  */}
      <Route path='/create-edit-shop' element={ userData ? <CreateEditShop/> : <Navigate to={"/signin"}/>}/>
      <Route path='/add-item' element={ userData ? <AddItem/> : <Navigate to={"/signin"}/>}/>
      <Route path='/edit-item/:itemId' element={ userData ? <EditItem/> : <Navigate to={"/signin"}/>}/>

      <Route path='/cart' element={ userData ? <CartPage/> : <Navigate to={"/signin"}/>}/>
      <Route path='/checkOut' element={ userData ? <CheckOut/> : <Navigate to={"/signin"}/>}/>
      <Route path='/order-placed' element={ userData ? <OrderPlaced/> : <Navigate to={"/signin"}/>}/>
      <Route path='/my-orders' element={ userData ? <MyOrders/> : <Navigate to={"/signin"}/>}/>
      <Route path='/track-orders/:orderId' element={ userData ? <TrackOrderPage/> : <Navigate to={"/signin"}/>}/>
      <Route path='/shop/:shopId' element={ userData ? <Shop/> : <Navigate to={"/signin"}/>}/>
    </Routes>
  );
};

export default App;