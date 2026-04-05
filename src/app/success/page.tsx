'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Clock, MessageCircle, ArrowLeft, Stethoscope } from 'lucide-react';
import { formatWhatsAppLink, generateWhatsAppMessage } from '@/lib/utils';

interface PatientData {
  name: string;
  country: string;
  disease: string;
  whatsapp: string;
}

export default function SuccessPage() {
  const router = useRouter();
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Get patient data from sessionStorage
    const data = sessionStorage.getItem('patientData');
    if (data) {
      setPatientData(JSON.parse(data));
    } else {
      // If no data, redirect to upload page
      router.push('/upload');
    }
  }, [router]);

  useEffect(() => {
    if (patientData && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (patientData && countdown === 0) {
      // Auto-trigger WhatsApp after countdown
      const message = generateWhatsAppMessage(
        patientData.name,
        patientData.country,
        patientData.disease
      );
      const whatsappUrl = formatWhatsAppLink(patientData.whatsapp, message);
      window.open(whatsappUrl, '_blank');
    }
  }, [countdown, patientData]);

  if (!patientData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const whatsappMessage = generateWhatsAppMessage(
    patientData.name,
    patientData.country,
    patientData.disease
  );
  const whatsappUrl = formatWhatsAppLink(patientData.whatsapp, whatsappMessage);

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
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="shadow-lg">
          <CardContent className="p-8 text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Request Submitted Successfully!
            </h1>

            <p className="text-lg text-gray-600 mb-6">
              Our medical team will contact you within{' '}
              <span className="font-semibold text-blue-600">24 hours</span>
            </p>

            {/* Timeline */}
            <div className="bg-blue-50 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="h-6 w-6 text-blue-600" />
                <span className="font-semibold text-blue-900">What happens next?</span>
              </div>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Initial Review</h4>
                    <p className="text-sm text-gray-600">Our team reviews your submitted information</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Expert Assignment</h4>
                    <p className="text-sm text-gray-600">A specialist doctor is assigned to your case</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Contact via WhatsApp</h4>
                    <p className="text-sm text-gray-600">You&apos;ll receive detailed consultation on WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Auto-trigger */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-center gap-2 mb-3">
                <MessageCircle className="h-6 w-6 text-green-600" />
                <span className="font-semibold text-green-900">Opening WhatsApp...</span>
              </div>
              <p className="text-sm text-green-700 mb-4">
                Auto-opening WhatsApp in {countdown} seconds to connect with our team
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                Open WhatsApp Now
              </a>
            </div>

            {/* Reference Number */}
            <div className="bg-gray-100 rounded-lg p-4 mb-8">
              <p className="text-sm text-gray-600">
                Reference ID: <span className="font-mono font-semibold">{Date.now().toString(36).toUpperCase()}</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Save this ID for your records
              </p>
            </div>

            {/* Back to Home */}
            <Link href="/">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
