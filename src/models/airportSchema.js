import mongoose from 'mongoose';

const airportSchema = new mongoose.Schema({
    airportCode: {type: String, required: true, trim: true},
    airportName: {type: String, required: true, trim: true},
    airportCity: {type: String, required: true, trim: true},
    airportCountry: {type: String, required: true, trim: true}
});

export default airportSchema;

