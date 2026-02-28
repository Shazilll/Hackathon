import React from 'react';
import { Download } from 'lucide-react';
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';

// Create styles for the PDF
const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontFamily: 'Helvetica',
    },
    header: {
        fontSize: 24,
        marginBottom: 20,
        textAlign: 'center',
        color: '#2563eb', // blue-600
        fontWeight: 'bold',
    },
    section: {
        marginBottom: 10,
        padding: 10,
        borderBottomText: '1px solid #eee',
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#4b5563',
    },
    text: {
        fontSize: 12,
        color: '#1f2937',
        marginBottom: 5,
        lineHeight: 1.5,
    },
    divider: {
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
        marginVertical: 15,
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 40,
        right: 40,
        fontSize: 10,
        textAlign: 'center',
        color: '#9ca3af',
    }
});

// PDF Document Component
const PrescriptionPDF = ({ data }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <Text style={styles.header}>MediSmart Prescription</Text>

            <View style={styles.section}>
                <Text style={styles.title}>Date</Text>
                <Text style={styles.text}>
                    {new Date(data.createdAt || Date.now()).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric'
                    })}
                </Text>
            </View>
            <View style={styles.divider} />

            <View style={styles.section}>
                <Text style={styles.title}>Diagnosis</Text>
                <Text style={styles.text}>{data.diagnosis || 'N/A'}</Text>
            </View>
            <View style={styles.divider} />

            <View style={styles.section}>
                <Text style={styles.title}>Prescribed Medicines</Text>
                {data.medicines && data.medicines.length > 0 ? (
                    data.medicines.map((med, index) => (
                        <Text key={index} style={styles.text}>• {med}</Text>
                    ))
                ) : (
                    <Text style={styles.text}>No medicines prescribed.</Text>
                )}
            </View>

            {data.aiExplanation && (
                <>
                    <View style={styles.divider} />
                    <View style={styles.section}>
                        <Text style={styles.title}>Doctor / AI Notes</Text>
                        <Text style={styles.text}>{data.aiExplanation}</Text>
                    </View>
                </>
            )}

            <Text style={styles.footer}>
                This is a digitally generated document from MediSmart.
                Please consult your doctor for any clarifications.
            </Text>
        </Page>
    </Document>
);

const PrescriptionDownloader = ({ data }) => {
    const [isGenerating, setIsGenerating] = React.useState(false);

    const handleDownload = async () => {
        setIsGenerating(true);
        try {
            // Generate PDF blob
            const blob = await pdf(<PrescriptionPDF data={data} />).toBlob();

            // Create download link
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Prescription_${new Date(data.createdAt || Date.now()).toISOString().split('T')[0]}.pdf`;
            document.body.appendChild(link);
            link.click();

            // Cleanup
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <button
            onClick={handleDownload}
            disabled={isGenerating}
            className={`flex items-center text-sm font-medium transition-colors ${isGenerating
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-blue-600 hover:text-blue-800'
                }`}
        >
            <Download size={16} className={`mr-1 ${isGenerating ? 'animate-pulse' : ''}`} />
            {isGenerating ? 'Generating PDF...' : 'Download PDF'}
        </button>
    );
};

export default PrescriptionDownloader;
