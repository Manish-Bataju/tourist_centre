import mongoose from 'mongoose';
import addressSchema from './addressSchema.js';

const roomSchema = new mongoose.Schema({
    roomType:{type: String, required: true, trim: true},
    roomImages: [{type: String, required: true, trim: true}],
    roomDescription: {type: String, required: true, trim: true},
    roomCapacity: {type: Number, required: true, min: 1},
    bedType: {type: String, required: true, trim: true},
    roomRating: {type: Number, required: true, min: 0, max: 5},
    roomPrice: {type: Number, required: true, min: 0},
    roomAmenities: [{type: String, trim: true}],
    roomAvailability: {type: Boolean, default: true},   
})


const hotelSchema = new mongoose.Schema({
    hotelName: {type: String, required: true, trim: true},
    hotelAddress:addressSchema,
    hotelPhone: {type: String, required: true, trim: true},
    hotelPhoneVerified: {type: Boolean, default: false},
    hotelContactPerson: {type: String, required: true, trim: true},
    hotelEmergencyNo: {type: String, required: true, trim: true},
    hotelEmail: {type: String, required: true, trim: true},
    hotelEmailVerified: {type: Boolean, default: false},
    hotelDescription: {type: String, required: true, trim: true},
    hotelRating:[ {
        source: {type: String, trim: true},
        rating:{type: Number, required: true, min: 0, max: 5},
        referenceLink: {type: String, trim: true}
    }],
    hotelType: {type: String, enum:['Resort', 'Boutique', 'Business', 'Guest House', 'Standard'], required: true},
    hotelAmenities: [{type: String, trim: true}],
    hotelImages: [{type: String, trim: true}],
    hotelRooms: [roomSchema],
    hotelPolicies: {type: String, trim: true},
    hotelCheckInTime: {type: String, required: true, trim: true},
    hotelCheckOutTime: {type: String, required: true, trim: true},
    hotelLocation: {type: String, trim: true},
    hotelSocialLink: [
        {facebook: {type: String, trim: true}},
        {instagram: {type: String, trim: true}},
        {tiktok: {type: String, trim: true}},
        {twitter: {type: String, trim: true}},
        {threads: {type: String, trim: true}}
    ],
    hotelBusinessRegistrationDocs:[{
        docName:{type: String, required: true},
         docImage:{type: String, required: true}
        }],
    hotelAwardDocs:[{
        awardTitle:{type: String, trim: true},
        awardYear: {type: Number, min: 2000,},
        awardDescription: {type: String, trim: true},
        awardBy: {type: String, trim: true},
        awardImage:{type: String, trim: true}
    }],
    hotelVehicleID: [{type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle'}],
    allowHotelVehicleToRent: {type: Boolean, default: false}
})
const Hotel = mongoose.model('Hotel', hotelSchema);

export default Hotel;