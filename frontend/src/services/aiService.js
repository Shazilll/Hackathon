import API from './api';

/**
 * AI Service to handle medical intelligence features
 */
const aiService = {
  // AI Feature 1: Smart Symptom Checker
  getDiagnosis: async (patientData) => {
    console.log("Mock Diagnosis Request:", patientData);
    // Fake delay
    await new Promise(r => setTimeout(r, 1500));
    return {
      riskLevel: "Moderate",
      possibleConditions: ["Viral Pharyngitis", "Common Cold", "Seasonal Allergies"],
      recommendation: "Rest, hydrate, and take over-the-counter pain relievers. Consult if symptoms worsen after 3 days."
    };
  },

  // AI Feature 2: Prescription Simplifier
  getPrescriptionExplanation: async (prescriptionData) => {
    console.log("Mock Explanation Request:", prescriptionData);
    await new Promise(r => setTimeout(r, 1000));
    return {
      explanation: "Amoxicillin is an antibiotic to treat bacterial infections. Take it exactly as prescribed, even if you feel better. Ibuprofen will help manage pain and reduce fever. Take it with food to avoid stomach upset."
    };
  },

  // AI Feature 3: Appointment Optimization
  predictClinicLoad: async () => {
    console.log("Mock Prediction Request");
    await new Promise(r => setTimeout(r, 500));
    return {
      busyHours: ["10:00 AM", "02:00 PM"],
      recommendedSlots: ["11:30 AM", "03:30 PM"],
      congestionLevel: "75%"
    };
  }
};

export default aiService;