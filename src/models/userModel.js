import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import addressSchema from './addressSchema.js';


const userSchema = new mongoose.Schema({
    userName: { type: String, unique: true},
    title: {type: String, default: "", trim: true},
    firstName: {type: String, required: true, trim: true},
    middleName: {type: String, default: "", trim: true},
    lastName: {type: String, required: true, trim: true},
    gender: { type: String, enum: ["Male", "Female", "Other"], default: "Other" },
    dateOfBirth: {type: Date, required: true},
    address: {addressSchema},
    nationality: {type: String, required: true},
    mobileNo: {type: String, required: true,unique: true, trim: true},
    isMobileVerified: { type: Boolean, default: false },
    alternateMobileNo: {type: String, unique: true, sparse: true, trim: true},
    isAlternateMobileVerified: { type: Boolean, default: false },
    emergencyContact:{
        firstName: {type: String, required: true },
        lastName: {type: String, required: true},
        mobileNo: {type: String, required: true },
        email: {type: String, default: ""},
        address: {addressSchema},
    },
    email: { type: String, required: true, unique: true , trim: true},
    isEmailVerified: { type: Boolean, default: false },
    role: { type: String, enum: ["Customer", "Admin", "Staff", "Guest"], required: true, default: "Guest" },
    language: {
         type: [String], //stores array of languages spoken as the userSelects.
         enum: ["English", "Spanish", "French", "German", "Chinese", "Japanese", "Other"],
         default: ["English"] //defaults to English if nothing is selected.
    },
    userProfileImage: {type: String, default: ""},
    bio: {type: String, default: "", maxLength: 500},
    moodStatus: { type: String, default: "Happy"}, //user can change the frequency of the mood status when required.
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    favorites:  {
        type: Map,
        of: String, //stores the type of the favorite (e.g., "Destination", "Activity", "Restaurant") as the key and the name or ID of the favorite item as the value.
        default: {} //initializes an empty map for storing user favorites.
    },
    password: { type: String, required: true, trim: true},
    isProfileVerified: { type: Boolean, default: false },
    lastLoginDate: { type: Date, default: null },
    termsAccepted: { type: Boolean, default: false },
}, {timestamps: true})

//Middleware to hash Password
userSchema.pre('save', async function(next){
if(!this.isModified('password')) return next(); //only hash the password if it has been modified (or is new)
try {
    const salt = await bcrypt.genSalt(10); //generate a salt with 10 rounds.
    this.password = await bcrypt.hash(this.password, salt); //hash the password using the generated salt.
    next(); //proceed to save the user document.    
} catch(err){
    next(err);
}
})

//Helper Method to compare Password
userSchema.methods.comparePassword = async function(candidatePassword){
    return bcrypt.compare(candidatePassword, this.password) //comparing candidate Password with the password in the database
}

//userSchema presave method to create a username from the first name and the last name.
userSchema.pre('save', async function(next){
    try{
    const firstChar = this.firstName.slice(0,2).toLowerCase(); //taking the first character of the first name and converting it to lowercase.    
    let baseUserName =  `${firstChar}.${this.lastName.toLowerCase()}`; //joining the first 2 character from the firstName with lastName to create a username

    //we will compare the baseUser to the available userNames if it matches then we will simply add last 2 digit of year of birth to the lastName.

    const existingUser = await mongoose.models.User.findOne({userName: baseUserName })

    if(existingUser){
        const year = this.dateOfBirth.getFullYear().toString();
        const lastTwoDigit = year.slice(-2)
        baseUserName = `${baseUserName}${lastTwoDigit}`
        }
        this.userName = baseUserName;
        next();
    }catch(err){
        next(err);
    };
})

const User = mongoose.model('User', userSchema)

export default User;