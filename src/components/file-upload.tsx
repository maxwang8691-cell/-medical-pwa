'use client';

import { useState, useCallback } from 'react';
import { Upload, X, Camera, FileText } from 'lucide-react';
import { cn, validateFile, compressImage } from '@/lib/utils';

interface FileUploadProps {
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
}

export function FileUpload({ onFilesChange, maxFiles = 5 }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

  const handleFileAdd = useCallback(async (newFiles: FileList | null) => {
    if (!newFiles) return;

    const validFiles: File[] = [];
    const updatedProgress: Record<string, number> = {};

    for (let i = 0; i < newFiles.length; i++) {
      if (files.length + validFiles.length >= maxFiles) break;

      const file = newFiles[i];
      const validation = validateFile(file);

      if (!validation.valid) {
        alert(validation.error);
        continue;
      }

      updatedProgress[file.name] = 0;
      setUploadProgress(prev => ({ ...prev, ...updatedProgress }));

      let fileToAdd = file;

      // Compress images
      if (file.type.startsWith('image/')) {
        try {
          fileToAdd = await compressImage(file, 1200);
        } catch (error) {
          console.error('Compression failed:', error);
        }
      }

      // Simulate progress
      setTimeout(() => {
        setUploadProgress(prev => ({ ...prev, [file.name]: 100 }));
      }, 500);

      validFiles.push(fileToAdd);
    }

    const updatedFiles = [...files, ...validFiles];
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  }, [files, maxFiles, onFilesChange]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileAdd(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileAdd(e.target.files);
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer',
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        )}
      >
        <input
          type="file"
          multiple
          accept="image/*,.pdf"
          onChange={(e) => handleFileAdd(e.target.files)}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-600">
            <span className="font-medium text-blue-600">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Images (JPEG, PNG) or PDF up to 10MB each
          </p>
        </label>
      </div>

      {/* Camera capture for mobile */}
      <div className="flex justify-center gap-2">
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleCameraCapture}
          className="hidden"
          id="camera-capture"
        />
        <label
          htmlFor="camera-capture"
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 cursor-pointer hover:bg-gray-200"
        >
          <Camera className="h-4 w-4" />
          Take Photo
        </label>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <FileText className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                <X className="h-4 w-4 text-gray-500" />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 text-center">
        {files.length} of {maxFiles} files
      </p>
    </div>
  );
}