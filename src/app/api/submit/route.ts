import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import { patientSchema } from '@/lib/validation';

const submitSchema = patientSchema.extend({
  files: z.array(z.any()).optional(),
});

const RATE_LIMIT_DURATION = 60000; // 1 minute
const MAX_REQUESTS = 3;

const ipRequests = new Map<string, { count: number; timestamp: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const requestData = ipRequests.get(ip);

  if (!requestData || now - requestData.timestamp > RATE_LIMIT_DURATION) {
    ipRequests.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (requestData.count >= MAX_REQUESTS) {
    return false;
  }

  requestData.count++;
  return true;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    
    const data = {
      name: formData.get('name') as string,
      age: parseInt(formData.get('age') as string),
      country: formData.get('country') as string,
      disease: formData.get('disease') as string,
      description: formData.get('description') as string,
      whatsapp: formData.get('whatsapp') as string,
      email: formData.get('email') as string,
    };

    const validation = submitSchema.safeParse(data);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    // Save patient record
    const { data: patient, error: patientError } = await supabase
      .from('patients')
      .insert({
        name: data.name,
        age: data.age,
        country: data.country,
        disease: data.disease,
        description: data.description,
        whatsapp: data.whatsapp,
        email: data.email || null,
      })
      .select('id')
      .single();

    if (patientError) {
      console.error('Patient insert error:', patientError);
      console.error('Error details:', JSON.stringify(patientError, null, 2));
      return NextResponse.json(
        { error: 'Failed to save patient data', details: patientError.message },
        { status: 500 }
      );
    }

    // Handle file uploads
    const files: File[] = [];
    for (let i = 0; formData.get(`file-${i}`); i++) {
      const file = formData.get(`file-${i}`) as File;
      if (file) files.push(file);
    }

    for (const file of files) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${patient.id}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('medical-files')
        .upload(fileName, file);

      if (uploadError) {
        console.error('File upload error:', uploadError);
        continue;
      }

      const { data: publicUrl } = supabase.storage
        .from('medical-files')
        .getPublicUrl(fileName);

      await supabase.from('uploads').insert({
        patient_id: patient.id,
        file_url: publicUrl.publicUrl,
      });
    }

    return NextResponse.json({
      success: true,
      patientId: patient.id,
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
