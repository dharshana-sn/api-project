import slots from '../models'
export const createSlots = async (req, res) => {
    const { doctorName, age, timeslots } = req.body;
    const slot = await slots.create({ doctorName, age, timeslots });
    res.json(slot);
};

export const getSlots = async (req, res) => {
    const slots = await slots.find({ workspace: req.params.workspaceId });
    res.json(slots);
};
