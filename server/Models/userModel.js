import mongoose from "mongoose"

const Schema = mongoose.Schema;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
        required: true,
    },
    phone: {
        type: String, // You can use Number, but String is better for leading zeros and symbols (+, -)
        required: true,
    },
    date: {
        type: Date,
        default: Date.now, // Automatically sets to current date/time
    }
})

const UserModel = mongoose.model('users', UserSchema);

export default UserModel;