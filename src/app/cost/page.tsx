'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { StickyCTA } from '@/components/sticky-cta';
import { Calculator, ArrowRight, DollarSign, Clock, MessageCircle, Stethoscope } from 'lucide-react';
import { formatWhatsAppLink, generateWhatsAppMessage } from '@/lib/utils';

const DISEASE_OPTIONS = [
  { value: 'cardiology', label: 'Cardiology (Heart)', baseCost: 5000 },
  { value: 'oncology', label: 'Oncology (Cancer)', baseCost: 15000 },
  { value: 'neurology', label: 'Neurology (Brain/Nerves)', baseCost: 8000 },
  { value: 'orthopedics', label: 'Orthopedics (Bones/Joints)', baseCost: 4000 },
  { value: 'gastroenterology', label: 'Gastroenterology (Digestive)', baseCost: 3500 },
  { value: 'dermatology', label: 'Dermatology (Skin)', baseCost: 2000 },
  { value: 'ophthalmology', label: 'Ophthalmology (Eyes)', baseCost: 3000 },
  { value: 'urology', label: 'Urology', baseCost: 3500 },
  { value: 'gynecology', label: 'Gynecology', baseCost: 3000 },
  { value: 'pediatrics', label: 'Pediatrics (Children)', baseCost: 2500 },
  { value: 'endocrinology', label: 'Endocrinology (Hormones)', baseCost: 2800 },
  { value: 'nephrology', label: 'Nephrology (Kidneys)', baseCost: 4500 },
  { value: 'pulmonology', label: 'Pulmonology (Lungs)', baseCost: 3500 },
  { value: 'rheumatology', label: 'Rheumatology', baseCost: 3000 },
];

const TREATMENT_OPTIONS = [
  { value: 'consultation', label: 'Initial Consultation Only', multiplier: 0.1, timeline: '1-2 days' },
  { value: 'diagnostics', label: 'Diagnostics & Tests', multiplier: 0.3, timeline: '3-5 days' },
  { value: 'minimally', label: 'Minimally Invasive', multiplier: 0.6, timeline: '1-2 weeks' },
  { value: 'surgery', label: 'Surgery Required', multiplier: 1.0, timeline: '2-4 weeks' },
  { value: 'comprehensive', label: 'Comprehensive Treatment', multiplier: 1.5, timeline: '1-3 months' },
];

export default function CostEstimatorPage() {
  const [diseaseType, setDiseaseType] = useState('');
  const [treatmentType, setTreatmentType] = useState('');

  const selectedDisease = DISEASE_OPTIONS.find(d => d.value === diseaseType);
  const selectedTreatment = TREATMENT_OPTIONS.find(t => t.value === treatmentType);

  const estimate = selectedDisease && selectedTreatment
    ? {
        minCost: Math.round(selectedDisease.baseCost * selectedTreatment.multiplier * 0.8),
        maxCost: Math.round(selectedDisease.baseCost * selectedTreatment.multiplier * 1.2),
        timeline: selectedTreatment.timeline,
      }
    : null;

  const whatsappMessage = selectedDisease
    ? `Hi, I'm interested in ${selectedDisease.label} treatment. Can you provide more details about the cost and process?`
    : 'Hello, I need medical consultation';

  const whatsappUrl = formatWhatsAppLink('+1234567890', whatsappMessage);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <Stethoscope className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold text-gray-900">MedConsult</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Calculator className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-2xl">Treatment Cost Estimator</CardTitle>
                <CardDescription>
                  Get an estimated cost range for your medical treatment
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="disease">Select Medical Condition</Label>
              <Select
                id="disease"
                value={diseaseType}
                onChange={(e) => setDiseaseType(e.target.value)}
                options={DISEASE_OPTIONS}
              />
            </div>

            <div>
              <Label htmlFor="treatment">Select Treatment Type</Label>
              <Select
                id="treatment"
                value={treatmentType}
                onChange={(e) => setTreatmentType(e.target.value)}
                options={TREATMENT_OPTIONS}
              />
            </div>

            {estimate && (
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Estimated Cost</h3>
                  <div className="flex items-center justify-center gap-2 text-3xl font-bold text-blue-600">
                    <DollarSign className="h-8 w-8" />
                    {estimate.minCost.toLocaleString()} - {estimate.maxCost.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">USD</p>
                </div>

                <div className="border-t border-blue-200 pt-4">
                  <div className="flex items-center justify-center gap-2 text-gray-700">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">Estimated Timeline:</span>
                    <span>{estimate.timeline}</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                  <p className="mb-2">
                    <strong>Note:</strong> This is an estimate based on typical cases. 
                    Actual costs may vary depending on:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-gray-500">
                    <li>Specific procedure complexity</li>
                    <li>Hospital and location</li>
                    <li>Additional tests required</li>
                    <li>Length of stay</li>
                  </ul>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  Talk to Specialist on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            )}

            {!estimate && (
              <div className="text-center py-8 text-gray-500">
                <Calculator className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p>Select your condition and treatment type to get an estimate</p>
              </div>
            )}

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Disclaimer:</strong> This cost estimator provides rough estimates only. 
                For accurate pricing, please upload your reports or contact us directly for a personalized quote.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <FloatingWhatsAppButton />
      <StickyCTA />
    </div>
  );
}
