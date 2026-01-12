'use client';

import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Upload, X, FileImage } from 'lucide-react';

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: Record<string, string[]>;
  multiple?: boolean;
  maxFiles?: number;
  label?: string;
  hint?: string;
  accentColor?: 'lilac' | 'mint' | 'sky';
}

const colorMap = {
  lilac: {
    border: 'border-violet-300',
    borderActive: 'border-violet-500',
    bg: 'bg-violet-50',
    bgActive: 'bg-violet-100',
    text: 'text-violet-600',
    icon: 'text-violet-500',
  },
  mint: {
    border: 'border-emerald-300',
    borderActive: 'border-emerald-500',
    bg: 'bg-emerald-50',
    bgActive: 'bg-emerald-100',
    text: 'text-emerald-600',
    icon: 'text-emerald-500',
  },
  sky: {
    border: 'border-sky-300',
    borderActive: 'border-sky-500',
    bg: 'bg-sky-50',
    bgActive: 'bg-sky-100',
    text: 'text-sky-600',
    icon: 'text-sky-500',
  },
};

const UploadZone: React.FC<UploadZoneProps> = ({
  onFilesSelected,
  accept = { 'image/*': ['.png', '.jpg', '.jpeg', '.psd'] },
  multiple = false,
  maxFiles = 1,
  label = 'Drop files here',
  hint = 'or click to browse',
  accentColor = 'lilac',
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const colors = colorMap[accentColor];

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setFiles(acceptedFiles);
      onFilesSelected(acceptedFiles);
    },
    [onFilesSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxFiles,
  });

  const rootProps = getRootProps();

  const removeFile = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onFilesSelected(newFiles);
  };

  return (
    <div className="space-y-3">
      <motion.div
        onClick={rootProps.onClick}
        onKeyDown={rootProps.onKeyDown}
        onFocus={rootProps.onFocus}
        onBlur={rootProps.onBlur}
        tabIndex={rootProps.tabIndex}
        role={rootProps.role}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`
          relative cursor-pointer rounded-lg border-2 border-dashed p-6 
          transition-all duration-200 text-center
          ${isDragActive 
            ? `${colors.borderActive} ${colors.bgActive}` 
            : `${colors.border} ${colors.bg} hover:${colors.borderActive}`}
        `}
      >
        <input {...getInputProps()} />
        
        {/* Upload Icon */}
        <motion.div
          animate={isDragActive ? { y: -5, scale: 1.1 } : { y: 0, scale: 1 }}
          className={`mx-auto mb-3 ${colors.icon}`}
        >
          <Upload className="h-8 w-8 mx-auto" />
        </motion.div>

        <p className={`text-sm font-semibold ${colors.text}`}>{label}</p>
        {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
      </motion.div>

      {/* Selected Files */}
      {files.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className={`h-8 w-8 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                  <FileImage className={`h-4 w-4 ${colors.icon}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{file.name}</p>
                  <p className="text-xs text-slate-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={(e) => removeFile(index, e)}
                className="ml-2 p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors flex-shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default UploadZone;
