import bcrypt from 'bcrypt';
import mongoose from "mongoose";
import addressSchema from "./addressSchema";

const driverSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true},
    middleName: { type: String, trim: true},
    lastName: { type: String, required: true, trim: true},
    address: addressSchema,
    email: { type: String, unique: true, trim: true},
    isEmailVerified: { type: Boolean, default: false },
    mobileNo:{type: String, unique: true, trim: true},
    isMobileNoVerified: { type: Boolean, default: false },
    alternateMobileNo: { type: String, unique: true, trim: true },
    isAlternateMobileNoVerified: { type: Boolean, default: false },
    password: { type: String, required: true },
    profileImage: { type: String },
    licenseNumber: { type: String, unique: true, trim: true },
    licenseExpiryDate: { type: Date },
    licenseImages: [{type: String, default:[]}],
    driverProfileImage: { type: String },
    driverRating: { type: Number, min: 0, max: 5 },
    driverStatus: { type: String, enum: ["Active", "Inactive", "Suspended"], default: "Active" },  
    profileVerified: { type: Boolean, default: false },
    driverVehicle: {type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle'}
    })

    //Middleware to hash Password
    driverSchema.pre('save',async function(next){
        if(!this.isModified('password')) return next();
    try{

    const salt = await bcrypt.genSalt(10);
    this.password =  bcrypt.hash(this.password, salt);
    next();
    }catch(err){
        next(err)
    }
    })

    //Helper Method to compare Password
    driverSchema.methods.comparePassword = async function(candidatePassword){
        return bcrypt.comparePassword(candidatePassword, this.password)
    }

    const Driver = mongoose.model('Driver', driverSchema)

    export default Driver;