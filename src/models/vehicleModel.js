import mongoose from  'mongoose'

const vehicleSchema = new mongoose.Schema({
    vehicleType: { type: String, enum:["Sedan", "HatchBack", "SUV", "2WD SUV", "4WD SUV","Micro Bus", "Mini Bus", "Bus"], trim: true },
    vehicleManufacturer: { type: String, enum:["Hyundai", "Toyota", "Honda", "Ford", "Tata", "Eicher", "Ashok Leyland", "Higer", "BYD", "Nissan", "ISUZU", "Other"], trim: true },
    vehicleModel: { type: String, trim: true },
    vehicleYear: { type: Number },
    vehicleEngineCapacity: { type: Number },
    vehicleFuelType: { type: String, enum:["Petrol", "Diesel", "Electric", "Hybrid"], trim: true },
    vehicleColor: { type: String, trim: true },
    vehicleSeatingCapacity: { type: Number },
    vehicleRegistrationNumber: { type: String, unique: true, trim: true },
    vehicleRegistrationNumberImage: { type: String },
    vehicleRegistrationExpiryDate: { type: Date },
    vehicleInsuranceNumber: { type: String, unique: true, trim: true },
    vehicleInsuranceExpiryDate: { type: Date },
    vehicleInsurancePolicyDocument: { type: String },
    vehicleInsurancePolicyType: { type: String, enum:["First Party", "Third Party"], trim: true },
    vehicleOwnershipType: { type: String, enum:["Owned", "Leased", "Rented"], trim: true },
    vehicleFeatures: { Type: String, enum: ["Air Conditioning", "Internet Connectivity", "Central Locking", "Anti-lock Braking System (ABS)", "Airbags", "GPS"], trim: true },
    vehicleImages: [{ type: String, default: [] }],
})

const Vehicle = mongoose.model('Vehicle', vehicleSchema)

export default Vehicle;