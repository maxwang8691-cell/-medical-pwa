import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
  },
});

export async function uploadFileToStorage(file: File, patientId: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${patientId}/${Date.now()}.${fileExt}`;
  const filePath = `uploads/${fileName}`;

  const { error } = await supabase.storage
    .from('medical-files')
    .upload(filePath, file);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from('medical-files')
    .getPublicUrl(filePath);

  return data.publicUrl;
}

export async function savePatientRecord(patientData: {
  name: string;
  age: number;
  country: string;
  disease: string;
  description: string;
  whatsapp: string;
  email: string;
}): Promise<string> {
  const { data, error } = await supabase
    .from('patients')
    .insert(patientData)
    .select('id')
    .single();

  if (error) {
    throw error;
  }

  return data.id;
}

export async function saveUploadRecord(patientId: string, fileUrl: string): Promise<void> {
  const { error } = await supabase
    .from('uploads')
    .insert({
      patient_id: patientId,
      file_url: fileUrl,
    });

  if (error) {
    throw error;
  }
}
