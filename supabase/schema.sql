-- Supabase Database Schema for Medical Consultation Platform

-- Enable RLS (Row Level Security)
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL CHECK (age > 0 AND age <= 120),
    country VARCHAR(100) NOT NULL,
    disease VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    whatsapp VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'contacted', 'closed'))
);

-- Create uploads table
CREATE TABLE IF NOT EXISTS uploads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_patients_created_at ON patients(created_at DESC);
CREATE INDEX idx_patients_whatsapp ON patients(whatsapp);
CREATE INDEX idx_patients_status ON patients(status);
CREATE INDEX idx_uploads_patient_id ON uploads(patient_id);

-- Enable RLS on tables
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE uploads ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for form submissions)
CREATE POLICY "Allow public insert on patients" ON patients
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "Allow public insert on uploads" ON uploads
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

-- Create storage bucket for medical files
-- Run this in Supabase Dashboard -> Storage -> New Bucket
-- Bucket name: medical-files
-- Public: false (files are accessed via signed URLs)

-- Create storage policy for uploads
-- In Supabase Dashboard -> Storage -> Policies:
-- Policy: Allow public uploads to medical-files
-- Allowed operations: INSERT
-- Target: medical-files
-- Definition: true
