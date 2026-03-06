import mongoose from 'mongoose';
import airlineSchema from './airportSchema.js'

const bookingSchema = new mongoose.Schema({
userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},

// Stay Details
hotelId: {type: mongoose.Schema.Types.ObjectId, ref:'Hotel'},

//Check out or Check In
checkIn: {type: Date, required: true},
checkOut: {type: Date, required: true},

//Pick up & Drop Off:
airportPickUp:{type: Boolean, default: false},
airportDropOff: {type: Boolean, default: false},

//only populate if the airportPickOff and DropOff is selected.

fightType: {type: String, enum: ['Domestic', 'International'], default: International},
flightNumber: {type: String, trim: true},
internationalAirline: {
    type: String,
    enum:['Nepal Airlines', 'Himalaya Airlines', 'Buddha Air',
    'Emirates', 'FlyDubai', 'Qatar Airways', 'Etihad Airways',
    'Turkish Airlines', 'Singapore Airlines', 'Malaysia Airlines',
    'Thai Airways', 'Thai Smile', 'Thai Lion Air',
    'Air India', 'IndiGo', 'SpiceJet', 'Vistara',
    'Biman Bangladesh', 'US-Bangla Airlines', 'Regent Airways',
    'SriLankan Airlines', 'Korean Air',
    'Air China', 'China Eastern', 'China Southern', 'Sichuan Airlines', 'Tibet Airlines',
    'Druk Air', 'Bhutan Airlines', 'Cathay Dragon']},
domesticAirline:{type: String, enum:['Buddha Airways', 'Yeti Airways', 'Saurya', 'Tara Air', 'Goma Air'], default: 'Buddha Air'},
airlineCode: airlineSchema,

// Transportation
vehicleId: {type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle'},
driverId: {type: mongoose.Schema.Types.ObjectId, ref: 'Driver'},
rentalType: {type: String, enum:['None', 'Self Drive', 'With Driver']},

bookingStatus: {type: String, enum:['Booked', 'Pending', 'Cancelled', 'Negotiating'], default:'Pending'}
})

const Booking = mongoose.model('Booking', bookingSchema)

export default Booking;