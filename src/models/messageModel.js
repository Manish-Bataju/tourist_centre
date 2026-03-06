import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
 conversationId:{type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true},

//Message Content
content: {type: String, required: true, trim: true},
attachments: [{type: String}],

//quoted reply :
replyTo: {type: mongoose.Schema.Types.ObjectId, ref: 'Message', default: null}, 

//Profile Image of sender or receiver.
senderImage: {type: String}, //URl to pictures

// TimeStamps
sentAt: {type: Date, default: Date.now},
receivedAt: {type: Date, default: Date.now},
readAt: {type: Date},

// Status of the message
status: {type: String, enum:['Sent', 'Pending', 'Delivered', 'Read' ], default: 'Sent'},

});


export default mongoose.model('Message', messageSchema);