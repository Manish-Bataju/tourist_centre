import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
    streetName: {type: String, required: true, trim: true},
    city: {type: String, required: true, trim: true},
    state: {type: String, required: true, trim: true},
    postalCode: {type: String, required: true, trim: true},
    country: {type: String, required: true, trim: true},
})

export default addressSchema;