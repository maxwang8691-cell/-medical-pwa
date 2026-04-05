import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Stethoscope, 
  Shield, 
  Globe, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  FileText,
  MessageCircle,
  Users
} from 'lucide-react';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { StickyCTA } from '@/components/sticky-cta';

export const metadata: Metadata = {
  title: 'Medical Consultation Platform | International Healthcare',
  description: 'Get free medical review from international specialists. Upload your reports and receive expert consultation within 24 hours.',
  keywords: 'medical consultation, healthcare, international patients, medical second opinion',
  openGraph: {
    title: 'Medical Consultation Platform',
    description: 'Get free medical review from international specialists',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">MedConsult</span>
            </div>
            <Link href="/upload">
              <Button className="hidden md:flex bg-blue-600 hover:bg-blue-700">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                <Shield className="h-4 w-4" />
                <span>Secure & Confidential</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Get Expert{' '}
                <span className="text-blue-600">Medical Review</span>{' '}
                Within 24 Hours
              </h1>
              
              <p className="text-lg text-gray-600 max-w-lg">
                Connect with international healthcare specialists. Upload your medical 
                reports and receive professional consultation from experienced doctors.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/upload" className="flex-1 sm:flex-initial">
                  <Button 
                    size="lg" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 text-lg rounded-xl"
                  >
                    Get Free Medical Review
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/cost" className="flex-1 sm:flex-initial">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="w-full py-6 text-lg rounded-xl"
                  >
                    Calculate Cost
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Free Initial Review</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Globe className="h-5 w-5 text-blue-500" />
                  <span>International Patients</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <span>24h Response Time</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-blue-50 border-none">
                    <CardContent className="p-6 text-center">
                      <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                      <div className="text-2xl font-bold text-gray-900">10K+</div>
                      <div className="text-sm text-gray-600">Patients Helped</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-green-50 border-none">
                    <CardContent className="p-6 text-center">
                      <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <div className="text-2xl font-bold text-gray-900">98%</div>
                      <div className="text-sm text-gray-600">Satisfaction Rate</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-purple-50 border-none">
                    <CardContent className="p-6 text-center">
                      <Globe className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                      <div className="text-2xl font-bold text-gray-900">50+</div>
                      <div className="text-sm text-gray-600">Countries Served</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-orange-50 border-none">
                    <CardContent className="p-6 text-center">
                      <Stethoscope className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                      <div className="text-2xl font-bold text-gray-900">200+</div>
                      <div className="text-sm text-gray-600">Specialist Doctors</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get started with your medical consultation in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-blue-100 hover:border-blue-300 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-sm font-semibold text-blue-600 mb-2">Step 1</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Upload Reports</h3>
                <p className="text-gray-600">
                  Upload your medical reports, images, and documents securely
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-100 hover:border-green-300 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-green-600" />
                </div>
                <div className="text-sm font-semibold text-green-600 mb-2">Step 2</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Review</h3>
                <p className="text-gray-600">
                  Our specialists review your case and prepare recommendations
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-100 hover:border-purple-300 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-purple-600" />
                </div>
                <div className="text-sm font-semibold text-purple-600 mb-2">Step 3</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Get Consultation</h3>
                <p className="text-gray-600">
                  Receive detailed consultation via WhatsApp within 24 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">HIPAA Compliant</h4>
                      <p className="text-blue-100 text-sm">Your data is encrypted and secure</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="h-6 w-6 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">International Network</h4>
                      <p className="text-blue-100 text-sm">Access to world-class specialists</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-6 w-6 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Fast Response</h4>
                      <p className="text-blue-100 text-sm">Get answers within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <Link href="/upload">
                  <Button 
                    size="lg" 
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-6 px-8 text-lg rounded-xl"
                  >
                    Start Your Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <p className="mt-4 text-blue-100 text-sm">
                  Free initial review • No commitment required
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Stethoscope className="h-6 w-6 text-blue-400" />
                <span className="text-lg font-bold">MedConsult</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting international patients with world-class healthcare specialists.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/upload" className="hover:text-white">Upload Reports</Link></li>
                <li><Link href="/cost" className="hover:text-white">Cost Estimator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-sm text-gray-400">
                WhatsApp: +1234567890<br />
                Available 24/7
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p className="mb-2">
              <strong className="text-yellow-400">Disclaimer:</strong> This is not a medical diagnosis service. 
              Consultation results are for informational purposes only.
            </p>
            <p>&copy; 2024 MedConsult. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsAppButton />
      <StickyCTA />
    </div>
  );
}