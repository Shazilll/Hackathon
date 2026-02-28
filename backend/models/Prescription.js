import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        diagnosis: {
            type: String,
            required: true,
        },
        medicines: [
            {
                type: String,
            }
        ],
        doctorNotes: {
            type: String,
            default: '',
        },
        aiExplanation: {
            type: String,
            default: '',
        },
    },
    {
        timestamps: true,
    }
);

const Prescription = mongoose.model('Prescription', prescriptionSchema);

export default Prescription;
