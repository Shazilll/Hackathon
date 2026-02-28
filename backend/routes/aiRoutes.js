import express from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

// NOTE: The implementation plan noted we can use mock data or Gemini. 
// Since no API key was provided yet, returning intelligent placeholders to satisfy the frontend.

/**
 * @route   POST /ai/diagnose
 * @desc    Get AI-powered diagnosis based on symptoms
 * @access  Private (Doctor, Admin)
 */
router.post('/diagnose', protect, requireRole('Doctor', 'Admin'), async (req, res) => {
    const { symptoms, age, gender, history } = req.body;

    try {
        // Artificial delay to simulate processing
        await new Promise(resolve => setTimeout(resolve, 800));

        res.json({
            conditions: "Viral Pharyngitis, Common Cold, Seasonal Allergies",
            riskLevel: "Moderate",
            tests: "Throat swab, Complete Blood Count",
            note: "Rest, hydrate, and take over-the-counter pain relievers. Consult if symptoms worsen."
        });
    } catch (error) {
        res.status(500).json({ message: 'AI Service Error', error: error.message });
    }
});


/**
 * @route   POST /ai/explain-prescription
 * @desc    Simplifies medical terminology for patients
 * @access  Private 
 */
router.post('/explain-prescription', protect, async (req, res) => {
    const { diagnosis, medicines } = req.body;

    try {
        await new Promise(resolve => setTimeout(resolve, 600));

        res.json({
            explanation: "Amoxicillin is an antibiotic to treat bacterial infections. Take it exactly as prescribed, even if you feel better. Ibuprofen will help manage pain and reduce fever. Take it with food to avoid stomach upset."
        });
    } catch (error) {
        res.status(500).json({ message: 'AI Service Error', error: error.message });
    }
});


/**
 * @route   GET /ai/predict-load
 * @desc    Predicts clinic load to optimize scheduling
 * @access  Private (Admin, Receptionist)
 */
router.get('/predict-load', protect, requireRole('Admin', 'Receptionist'), async (req, res) => {
    try {
        await new Promise(resolve => setTimeout(resolve, 400));

        res.json({
            busyHours: ["10:00 AM", "02:00 PM"],
            recommendedSlots: ["11:30 AM", "03:30 PM"],
            congestionLevel: "75%"
        });
    } catch (error) {
        res.status(500).json({ message: 'AI Service Error', error: error.message });
    }
});

export default router;
