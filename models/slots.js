import mongoose from "mongoose";
const slotsSchema = new mongoose.Schema({
    doctorName: String,
    age: Number,
    timeslots: [String],
}, { timestamps: true });

const slots = mongoose.model('TimeSlots', slotsSchema);
export default slots;