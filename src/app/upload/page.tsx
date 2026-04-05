'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { FileUpload } from '@/components/file-upload';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { StickyCTA } from '@/components/sticky-cta';
import { patientSchema } from '@/lib/validation';
import { Stethoscope, ChevronLeft, ChevronRight, Shield, AlertCircle, Loader2 } from 'lucide-react';

const COUNTRIES = [
  { value: 'US', label: 'United States' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'CA', label: 'Canada' },
  { value: 'AU', label: 'Australia' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
  { value: 'IN', label: 'India' },
  { value: 'CN', label: 'China' },
  { value: 'JP', label: 'Japan' },
  { value: 'BR', label: 'Brazil' },
  { value: 'MX', label: 'Mexico' },
  { value: 'AE', label: 'UAE' },
  { value: 'SA', label: 'Saudi Arabia' },
  { value: 'SG', label: 'Singapore' },
  { value: 'OTHER', label: 'Other' },
];

const DISEASES = [
  { value: 'cardiology', label: 'Cardiology (Heart)' },
  { value: 'oncology', label: 'Oncology (Cancer)' },
  { value: 'neurology', label: 'Neurology (Brain/Nerves)' },
  { value: 'orthopedics', label: 'Orthopedics (Bones/Joints)' },
  { value: 'gastroenterology', label: 'Gastroenterology (Digestive)' },
  { value: 'dermatology', label: 'Dermatology (Skin)' },
  { value: 'ophthalmology', label: 'Ophthalmology (Eyes)' },
  { value: 'urology', label: 'Urology' },
  { value: 'gynecology', label: 'Gynecology' },
  { value: 'pediatrics', label: 'Pediatrics (Children)' },
  { value: 'endocrinology', label: 'Endocrinology (Hormones)' },
  { value: 'nephrology', label: 'Nephrology (Kidneys)' },
  { value: 'pulmonology', label: 'Pulmonology (Lungs)' },
  { value: 'rheumatology', label: 'Rheumatology' },
  { value: 'other', label: 'Other' },
];

export default function UploadPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    country: '',
    disease: '',
    description: '',
    whatsapp: '',
    email: '',
  });
  const [files, setFiles] = useState<File[]>([]);

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when field is edited
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateStep = () => {
    const stepFields: Record<number, string[]> = {
      1: ['name', 'age', 'country'],
      2: ['disease', 'description'],
      3: [],
      4: ['whatsapp'],
    };

    const fieldsToValidate = stepFields[step];
    const stepData: Record<string, string | number> = {};

    fieldsToValidate.forEach(field => {
      if (field === 'age') {
        stepData[field] = parseInt(formData[field as keyof typeof formData]) || 0;
      } else {
        stepData[field] = formData[field as keyof typeof formData];
      }
    });

    const result = patientSchema.safeParse({ ...formData, age: parseInt(formData.age) || 0 });
    
    if (!result.success) {
      const stepErrors: Record<string, string> = {};
      const issues = result.error.issues || [];
      issues.forEach((error) => {
        const path = error.path[0];
        if (typeof path === 'string' && fieldsToValidate.includes(path)) {
          stepErrors[path] = error.message;
        }
      });
      
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;

    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('age', formData.age);
      formDataToSend.append('country', formData.country);
      formDataToSend.append('disease', formData.disease);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('whatsapp', formData.whatsapp);
      formDataToSend.append('email', formData.email);

      files.forEach((file, index) => {
        formDataToSend.append(`file-${index}`, file);
      });

      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formDataToSend,
      });

      if (response.ok) {
        // Store data in sessionStorage for success page
        sessionStorage.setItem('patientData', JSON.stringify(formData));
        router.push('/success');
      } else {
        const error = await response.json();
        alert(error.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your full name"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                placeholder="Enter your age"
                className={errors.age ? 'border-red-500' : ''}
                min="1"
                max="120"
              />
              {errors.age && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.age}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="country">Country *</Label>
              <Select
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                options={COUNTRIES}
                className={errors.country ? 'border-red-500' : ''}
              />
              {errors.country && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.country}
                </p>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="disease">Type of Disease/Condition *</Label>
              <Select
                id="disease"
                value={formData.disease}
                onChange={(e) => handleInputChange('disease', e.target.value)}
                options={DISEASES}
                className={errors.disease ? 'border-red-500' : ''}
              />
              {errors.disease && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.disease}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="description">Brief Description of Your Condition *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Please describe your symptoms, current treatment, and any other relevant information..."
                rows={5}
                className={errors.description ? 'border-red-500' : ''}
              />
              <p className="text-xs text-gray-500 mt-1">
                Minimum 10 characters required
              </p>
              {errors.description && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.description}
                </p>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label>Upload Medical Reports (Optional)</Label>
              <p className="text-sm text-gray-600 mb-4">
                Upload images, PDFs, or take photos of your medical reports, test results, or prescriptions.
              </p>
              <FileUpload onFilesChange={setFiles} maxFiles={5} />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Secure Upload</h4>
                  <p className="text-sm text-blue-700">
                    Your files are encrypted and stored securely. Only authorized medical professionals can access them.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="whatsapp">WhatsApp Number *</Label>
              <Input
                id="whatsapp"
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                placeholder="+1234567890"
                className={errors.whatsapp ? 'border-red-500' : ''}
              />
              <p className="text-xs text-gray-500 mt-1">
                Include country code (e.g., +1 for USA, +44 for UK)
              </p>
              {errors.whatsapp && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.whatsapp}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email (Optional)</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="your@email.com"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-yellow-900">Privacy Notice</h4>
                  <p className="text-sm text-yellow-700">
                    By submitting, you agree to our privacy policy. This is not a medical diagnosis service. 
                    Our team will review your case and contact you within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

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
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Step {step} of {totalSteps}</span>
              </div>
              <span className="text-sm font-medium text-blue-600">
                {step === 1 && 'Personal Info'}
                {step === 2 && 'Medical Details'}
                {step === 3 && 'Upload Reports'}
                {step === 4 && 'Contact Info'}
              </span>
            </div>
            <Progress value={progress} className="mb-4" />
            <CardTitle className="text-2xl">
              {step === 1 && 'Tell us about yourself'}
              {step === 2 && 'Describe your condition'}
              {step === 3 && 'Upload your reports'}
              {step === 4 && 'How can we reach you?'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'We need some basic information to get started'}
              {step === 2 && 'Help us understand your medical needs better'}
              {step === 3 && 'Share any relevant medical documents (optional)'}
              {step === 4 && 'We will contact you within 24 hours'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {renderStep()}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className={step === 1 ? 'invisible' : ''}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>

              {step < totalSteps ? (
                <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700">
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Request
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      <FloatingWhatsAppButton />
      <StickyCTA />
    </div>
  );
}