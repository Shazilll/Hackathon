import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        age: {
            type: Number,
            required: true,
        },
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other'],
            required: true,
        },
        medicalHistory: {
            type: String,
            default: '',
        },
        contactNumber: {
            type: String,
            default: '',
        },
        bloodGroup: {
            type: String,
            default: '',
        }
    },
    {
        timestamps: true,
    }
);

const Patient = mongoose.model('Patient', patientSchema);

export default Patient;
