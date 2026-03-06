
import mongoose from 'mongoose';
import { cardSchema } from './transactionModel.js';

const walletSchema = new mongoose.Schema({
    userId:{ type: mongoose.Schema.Types.ObjectId, ref: "User", required:true},
    paymentMethod: [{ type: String, enum: ["Credit Card", "Debit Card", "Cash", "Fone Pay", "Mobile Banking"], trim: true }],
    availableBalance: { type: Number, default: 0 },
    loyaltyPoints: {type: Number},
    walletStatus: {type: String, enum:["Active", "Pending", "Suspended"]},
    lastTransaction: {type: mongoose.Schema.Types.ObjectId, ref: "Transaction", required: true},
    transactions: [{type: mongoose.Schema.Types.ObjectId, ref: "Transaction", required: true}],
    preferredPayment: cardSchema,
}, {timestamps: true})

const Wallet = mongoose.model('Wallet', walletSchema)

export default Wallet;