import Shop from "../models/shop.model.js"
import uploadOnCloudinary from "../utils/cloudinary.js"

export const createEditShop=async (req,res)=>{
    try {
        const {name,city,state,address}=req.body
        let shop=await Shop.findOne({owner:req.userId});
        let image = shop ? shop.image : "";
        if (req.file) {
            image = await uploadOnCloudinary(req.file.path);
        }
        if(!shop){
             shop = await Shop.create({
            name,city,state,address,image,owner:req.userId
        })
        }
        else{
            shop = await Shop.findByIdAndUpdate(shop._id,{
            name,city,state,address,image,owner:req.userId
            },{new:true})
        }
        
        await shop.populate("owner items")
        return res.status(200).json(shop)
    } catch (error) {
        return res.status(500).json({message:`create Shop error${error}`})
    }
}

export const getMyShop=async (req,res)=>{
    try {
        const shop=await Shop.findOne({owner:req.userId}).populate("owner").populate({
            path:"items",
            options:{sort:{updatedAt:-1}}
        })
        if(!shop){
            return res.status(200).json(null);
        }
        return res.status(200).json(shop)

    } catch (error) {
        return res.status(500).json({message:`get my Shop error${error}`})
        
    }
}

export const getShopByCity=async (req,res)=>{
    try {
        const {city}=req.params;
        const shop =await Shop.find({
            city:{$regex:new RegExp(`^${city}$`,"i")}
        }).populate("items")
        if(!shop){
            return res.status(400).json({message:"Shop not found"});
        }
        return res.status(200).json(shop);
    } catch (error) {
        return res.status(500).json({message:`Get Shop by city error ${error}`});
    }
}