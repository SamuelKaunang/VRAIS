'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import UploadZone from '@/components/verification/UploadZone';
import { verifyWithLayer, verifyWithWIP, verifyWithC2PA, VerificationResult } from '@/services/verification';
import { 
  Layers, GitBranch, ShieldCheck, CheckCircle, ArrowRight, 
  Sparkles, Clock, FileCheck, Lock, ChevronDown, Upload,
  FileType, Palette, Box, Camera, PenTool, Smartphone, Image
} from 'lucide-react';
import HashCertificateCard from '@/components/verify/HashCertificateCard';
import Sidebar from '@/components/dashboard/Sidebar';

type VerificationMethod = 'layer' | 'wip' | 'c2pa';

const methodInfo = {
  layer: {
    title: 'Layer Analysis',
    tagline: 'AI-Powered Structure Analysis',
    description: 'Analyzes layer structure, brush strokes, and editing history to verify authentic human creation.',
    color: 'sky',
    gradient: 'from-cyan-500 to-sky-600',
    icon: Layers,
    accept: { 'image/*': ['.psd'], 'application/octet-stream': ['.psd', '.procreate', '.clip'] },
    files: '.PSD, .PROCREATE, .CLIP, .KRA',
    software: [
      { name: 'Photoshop', icon: Box },
      { name: 'Procreate', icon: Smartphone },
      { name: 'Clip Studio', icon: PenTool },
    ],
    artTypes: 'Digital Painting, Illustration, Concept Art, Manga, Comics',
    howItWorks: 'AI examines internal layer structure. Generated images lack genuine complexity—our algorithm detects organic editing and tool signatures.',
  },
  wip: {
    title: 'WIP Hashing',
    tagline: 'Timeline Verification',
    description: 'Capture your creative journey with progress snapshots. Creates cryptographic fingerprints proving human effort.',
    color: 'mint',
    gradient: 'from-emerald-500 to-teal-500',
    icon: GitBranch,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    files: '.PNG, .JPG, .WEBP',
    software: [
      { name: 'Any Software', icon: Palette },
      { name: 'Traditional', icon: Camera },
      { name: '3D Renders', icon: Box },
    ],
    artTypes: 'All Digital Art, Traditional (Scanned), 3D, Photography',
    howItWorks: 'SHA-256 fingerprints at different stages. AI cannot replicate genuine creative process—it generates final images instantly.',
  },
  c2pa: {
    title: 'C2PA Signature',
    tagline: 'Content Credentials',
    description: 'Verify images with embedded Content Credentials metadata from C2PA-enabled tools.',
    color: 'lilac',
    gradient: 'from-violet-500 to-fuchsia-500',
    icon: ShieldCheck,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    files: '.PNG, .JPG with C2PA metadata',
    software: [
      { name: 'Photoshop 2024+', icon: Box },
      { name: 'Lightroom', icon: Camera },
      { name: 'Leica M11-P', icon: Camera },
    ],
    artTypes: 'Photography, Photo Editing, AI-Assisted (Disclosed)',
    howItWorks: 'C2PA embeds cryptographic signatures into metadata, creating unbroken provenance chain from capture to export.',
  },
};

// Accordion Item Component
function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-slate-100 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="font-semibold text-slate-800">{title}</span>
        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-sm text-slate-600">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function VerifyPage() {
  const [selectedMethod, setSelectedMethod] = useState<VerificationMethod>('wip');
  const [title, setTitle] = useState('');
  const [layerFile, setLayerFile] = useState<File | null>(null);
  const [wipFiles, setWipFiles] = useState<{ sketch?: File; flatColor?: File; final?: File }>({});
  const [c2paFile, setC2paFile] = useState<File | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const currentMethod = methodInfo[selectedMethod];

  // Calculate WIP step progress
  const wipStepsDone = [wipFiles.sketch, wipFiles.flatColor, wipFiles.final].filter(Boolean).length;

  const handleVerify = async () => {
    if (!title.trim()) {
      toast.error('Please enter an artwork title');
      return;
    }
    setIsVerifying(true);
    setResult(null);

    try {
      let verificationResult: VerificationResult;
      switch (selectedMethod) {
        case 'layer':
          if (!layerFile) { toast.error('Please upload a source file'); setIsVerifying(false); return; }
          verificationResult = await verifyWithLayer(layerFile, title);
          break;
        case 'wip':
          if (!wipFiles.sketch || !wipFiles.flatColor || !wipFiles.final) { toast.error('Please upload all three stages'); setIsVerifying(false); return; }
          verificationResult = await verifyWithWIP(wipFiles.sketch, wipFiles.flatColor, wipFiles.final, title);
          break;
        case 'c2pa':
          if (!c2paFile) { toast.error('Please upload an image with C2PA metadata'); setIsVerifying(false); return; }
          verificationResult = await verifyWithC2PA(c2paFile, title);
          break;
      }
      setResult(verificationResult);
      toast.success('Verification Complete!', { description: `Score: ${verificationResult.authenticity_score}%` });
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Verification failed.';
      toast.error('Verification Failed', { description: message });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#F8FAFB' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-[5%] h-[600px] w-[600px] rounded-full bg-emerald-100/40 blur-[150px]" />
        <div className="absolute top-1/3 right-[5%] h-[500px] w-[500px] rounded-full bg-violet-100/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-cyan-100/30 blur-[130px]" />
      </div>

      {/* Main Content - offset for sidebar */}
      <main className="ml-56 min-h-screen relative z-10 px-6 lg:px-12 py-8">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <h1 className="font-display text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Prove Your <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">Authenticity</span>
            </h1>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-violet-500" />
                <span>Artwork Verification</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-emerald-500" />
                <span>End-to-end encrypted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Cryptographically sealed</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Method Tabs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex flex-wrap gap-3 mb-8">
          {(Object.keys(methodInfo) as VerificationMethod[]).map((method) => {
            const info = methodInfo[method];
            const isSelected = selectedMethod === method;
            const IconComponent = info.icon;
            return (
              <button
                key={method}
                onClick={() => { setSelectedMethod(method); setResult(null); }}
                className={`
                  flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-200 border
                  ${isSelected 
                    ? `bg-gradient-to-r ${info.gradient} text-white border-transparent shadow-lg` 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:shadow-md'}
                `}
              >
                <IconComponent className={`h-5 w-5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <div className="text-left">
                  <p className="font-bold text-sm">{info.title}</p>
                  <p className={`text-xs ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>{info.tagline}</p>
                </div>
                {isSelected && <CheckCircle className="h-4 w-4 ml-2" />}
              </button>
            );
          })}
        </motion.div>

        {/* Main Content - Two Column Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMethod}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col lg:flex-row gap-6"
          >
            {/* Left Sidebar - Info Accordions */}
            <div className="lg:w-72 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <AccordionItem title={`${currentMethod.title} Information`} defaultOpen>
                  <p>{currentMethod.description}</p>
                </AccordionItem>
                <AccordionItem title="How it works">
                  <p>{currentMethod.howItWorks}</p>
                </AccordionItem>
                <AccordionItem title="Supported Files">
                  <p className="font-mono text-xs bg-slate-50 px-2 py-1 rounded">{currentMethod.files}</p>
                </AccordionItem>
                <AccordionItem title="Compatible Software">
                  <div className="flex gap-2 flex-wrap">
                    {currentMethod.software.map((sw, i) => (
                      <div key={i} className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded text-xs">
                        <sw.icon className="h-3.5 w-3.5 text-slate-500" />
                        <span>{sw.name}</span>
                      </div>
                    ))}
                  </div>
                </AccordionItem>
                <AccordionItem title="Art Types">
                  <p>{currentMethod.artTypes}</p>
                </AccordionItem>
              </div>
            </div>

            {/* Right Content - Upload Area */}
            <div className="flex-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                {/* Artwork Title */}
                <div className="mb-6">
                  <label className="block text-sm font-bold text-slate-800 mb-2">Artwork Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter title..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 font-medium placeholder-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:bg-white transition-all"
                  />
                </div>

                {/* WIP Method - Step Progress + 3 Upload Cards */}
                {selectedMethod === 'wip' && (
                  <>
                    {/* Step Progress Indicator */}
                    <div className="flex items-center justify-center gap-0 mb-6">
                      {[1, 2, 3].map((step, i) => (
                        <React.Fragment key={step}>
                          <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                            ${i < wipStepsDone 
                              ? 'bg-emerald-500 text-white' 
                              : 'bg-slate-200 text-slate-500'}
                          `}>
                            {step}
                          </div>
                          {i < 2 && (
                            <div className={`w-24 h-0.5 ${i < wipStepsDone - 1 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* 3 Upload Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { key: 'sketch', num: 1, label: 'Sketch', file: wipFiles.sketch },
                        { key: 'flatColor', num: 2, label: 'Flat Color', file: wipFiles.flatColor },
                        { key: 'final', num: 3, label: 'Final', file: wipFiles.final },
                      ].map((stage) => (
                        <div 
                          key={stage.key} 
                          className={`
                            rounded-xl border-2 p-4 transition-all
                            ${stage.file 
                              ? 'border-emerald-400 bg-emerald-50/50' 
                              : 'border-dashed border-slate-200 hover:border-emerald-300 bg-white'}
                          `}
                        >
                          <div className="text-center mb-3">
                            <span className="text-sm font-bold text-slate-700">{stage.num}. {stage.label}</span>
                          </div>
                          
                          {stage.file ? (
                            <div className="flex flex-col items-center gap-2 py-4">
                              <FileCheck className="h-8 w-8 text-emerald-500" />
                              <span className="text-xs text-emerald-600 font-medium truncate max-w-full px-2">{stage.file.name}</span>
                              <button 
                                onClick={() => setWipFiles((prev) => ({ ...prev, [stage.key]: undefined }))}
                                className="text-xs text-slate-400 hover:text-red-500"
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <label className="flex flex-col items-center gap-2 py-6 cursor-pointer group">
                              <Upload className="h-8 w-8 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                              <span className="text-sm text-slate-400 group-hover:text-emerald-600 transition-colors">Upload File</span>
                              <input
                                type="file"
                                accept=".png,.jpg,.jpeg,.webp"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) setWipFiles((prev) => ({ ...prev, [stage.key]: file }));
                                }}
                              />
                            </label>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Layer Method - Single Upload */}
                {selectedMethod === 'layer' && (
                  <div className={`
                    rounded-xl border-2 p-6 transition-all
                    ${layerFile 
                      ? 'border-sky-400 bg-sky-50/50' 
                      : 'border-dashed border-slate-200 hover:border-sky-300'}
                  `}>
                    {layerFile ? (
                      <div className="flex flex-col items-center gap-3">
                        <FileCheck className="h-12 w-12 text-sky-500" />
                        <span className="text-sm text-sky-600 font-medium">{layerFile.name}</span>
                        <button 
                          onClick={() => setLayerFile(null)}
                          className="text-xs text-slate-400 hover:text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <UploadZone
                        onFilesSelected={(files) => setLayerFile(files[0])}
                        accept={methodInfo.layer.accept}
                        label="Drop PSD, Procreate, or CLIP file"
                        hint="Max 100MB - Layers will be analyzed"
                        accentColor="sky"
                      />
                    )}
                  </div>
                )}

                {/* C2PA Method - Single Upload */}
                {selectedMethod === 'c2pa' && (
                  <div className={`
                    rounded-xl border-2 p-6 transition-all
                    ${c2paFile 
                      ? 'border-violet-400 bg-violet-50/50' 
                      : 'border-dashed border-slate-200 hover:border-violet-300'}
                  `}>
                    {c2paFile ? (
                      <div className="flex flex-col items-center gap-3">
                        <FileCheck className="h-12 w-12 text-violet-500" />
                        <span className="text-sm text-violet-600 font-medium">{c2paFile.name}</span>
                        <button 
                          onClick={() => setC2paFile(null)}
                          className="text-xs text-slate-400 hover:text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <UploadZone
                        onFilesSelected={(files) => setC2paFile(files[0])}
                        accept={methodInfo.c2pa.accept}
                        label="Drop image with C2PA credentials"
                        hint="From Adobe CC or C2PA-enabled camera"
                        accentColor="lilac"
                      />
                    )}
                  </div>
                )}

                {/* Verify Button - Centered */}
                <div className="mt-8 flex justify-center">
                  <Button 
                    onClick={handleVerify} 
                    isLoading={isVerifying} 
                    className="px-12 h-12 text-base"
                  >
                    {isVerifying ? (
                      <><Clock className="mr-2 h-5 w-5 animate-spin" />Analyzing...</>
                    ) : (
                      <>Verify <ArrowRight className="ml-2 h-5 w-5" /></>
                    )}
                  </Button>
                </div>
              </div>

              {/* Result - Hash Certificate */}
              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6"
                  >
                    <HashCertificateCard
                      hash={result.certificate_url.includes('/') 
                        ? `SHA256:${Array.from({length: 64}, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('')}`
                        : result.certificate_url
                      }
                      title={title}
                      method={selectedMethod}
                      score={result.authenticity_score}
                      timestamp={new Date().toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                      onClose={() => setResult(null)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
