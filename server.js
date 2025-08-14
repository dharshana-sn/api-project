import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const slotSchema = new mongoose.Schema({
    doctorName: String,
    age: Number,
    timeslots: [String],
});
const Slots = mongoose.model('Slot', slotSchema);

const createSlots = async (req, res) => {
    try {
        const { doctorName, age, timeslots } = req.body;
        const slot = await Slots.create({ doctorName, age, timeslots });
        res.status(201).json(slot);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


function format(date) {
    let h = date.getHours();
    let m = date.getMinutes();
    let ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return `${h}:${String(m).padStart(2, '0')}${ampm}`;
}

function toDate(time) {
    let [hourMin, period] = time.match(/(\d+:\d+)(am|pm)/).slice(1);
    let [h, m] = hourMin.split(':').map(Number);
    if (period === 'pm' && h !== 12) h += 12;
    if (period === 'am' && h === 12) h = 0;
    let date = new Date();
    date.setHours(h, m, 0, 0);
    return date;
}

function slotValueSplit(start, end) {
    let slots = [];
    let current = toDate(start);
    let endDate = toDate(end);

    while (current < endDate) {
        let next = new Date(current.getTime() + 30 * 60000);
        slots.push(`${format(current)} - ${format(next)}`);
        current = next;
    }
    return slots;
}

const getSlots = async (req, res) => {
    try {
        const slots = await Slots.find();

        const formattedSlots = slots.map(slot => {
            const splitRanges = slot.timeslots.flatMap(range => {
                const [start, end] = range.split(' - ');
                return slotValueSplit(start, end);
            });
            return {
                doctorName: slot.doctorName,
                age: slot.age,
                originalTimeslots: slot.timeslots,
                splitTimeslots: splitRanges
            };
        });

        res.status(200).json(formattedSlots);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const app = express();
app.use(express.json());

app.post('/api/timeslots', createSlots);
app.get('/api/timeslots/getDetails', getSlots);

connectDB();
app.listen(5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
});
