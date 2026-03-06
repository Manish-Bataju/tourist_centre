import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema({
   participants:[{
    participantId: {type: mongoose.Schema.Types.ObjectId, required: true},
    participantModel: {type: String, enum:['User', 'Driver', 'Hotel'], required: true},
   }],


bookingId: {type: mongoose.Schema.Types.ObjectId, ref: 'Booking', default: null},
messages: [{type: mongoose.Schema.Types.ObjectId, ref: 'Message'}],

createdAt: {type: Date, default: Date.now},
lastMessageAt:{type: Date},

//MetaData
senderIP: {type: String},
receiverIP: {type: String},
})

export default mongoose.model('Conversation', conversationSchema);