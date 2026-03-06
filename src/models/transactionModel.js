import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema({
  cardType: { type: String, enum: ["Visa", "MasterCard", "American Express", "Discover"], trim: true },
  cardNo: { type: String, trim: true }, // consider encrypting or tokenizing
  nameOnTheCard: { type: String, trim: true },
  expiryDate: { type: Date },
  cvvNo: { type: String, trim: true }, // also sensitive, should be encrypted
  cardStatus: { type: String, enum: ["Verified", "Unverified"], default: "Unverified" }
}, { _id: false });

export { cardSchema};


const transactionSchema = new mongoose.Schema({

        walletId: {type:mongoose.Schema.Types.ObjectId, ref: 'Wallet', required: true},
        paymentMethod:{ type: String,  enum: ["Credit Card", "Debit Card", "Cash", "Fone Pay", "Mobile Banking"], trim: true },
        transactionID: { type: String, unique: true, trim: true },
        transactionCategory:{type:String, enum:["Booking", "Refund", "Top-up", "Service Fee"], trim:true},
        refundReference: {type: String, trim: true},
        transactionDescription: {type: String, trim: true},
        amount: { type: Number, required: true },
        date: { type: Date, default: Date.now },
        currency: { type: String, enum: ["USD", "EUR", "GBP", "JPY", "NPR"], trim: true },
        exchangeRate: { type: Number, default: 1 },
        status: { type: String, enum: ["Pending", "Completed", "Failed"], trim: true },
        vatAmount: { type: Number, default: 0 },
        discountAmount: { type: Number, default: 0 },
        totalAmount: { type: Number, required: true },
        amountInWords: { type: String, trim: true },
        couponCode: { type: String, trim: true },
        voucherCode: { type: String, trim: true },
        paymentGateway: { type: String, enum: ["Stripe", "PayPal", "Square", "Razorpay"], trim: true },
        approvedBy: {type: String, trim: true},
        initiatedDeviceInfo: {type: String, trim: true},
        merchant: {type: String, trim: true},
        invoicedId: {type: String, trim: true},
        isReconciled: {type: Boolean, default: false},
        cardDetails: cardSchema

}, {timestamps: true})

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;




