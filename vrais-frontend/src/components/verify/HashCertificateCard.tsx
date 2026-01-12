'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Copy, Check, Share2, ShieldCheck, Clock, Layers, GitBranch,
  Fingerprint, ExternalLink, Twitter, Linkedin
} from 'lucide-react';
import { toast } from 'sonner';

interface HashCertificateCardProps {
  hash: string;
  title: string;
  method: 'layer' | 'wip' | 'c2pa';
  score: number;
  timestamp: string;
  onClose?: () => void;
}

const methodLabels: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  layer: { label: 'Layer Forensics', icon: Layers, color: 'text-cyan-400' },
  wip: { label: 'WIP Hashing', icon: GitBranch, color: 'text-emerald-400' },
  c2pa: { label: 'C2PA Signature', icon: Fingerprint, color: 'text-violet-400' },
};

export default function HashCertificateCard({
  hash,
  title,
  method,
  score,
  timestamp,
  onClose,
}: HashCertificateCardProps) {
  const [copied, setCopied] = useState(false);
  const methodInfo = methodLabels[method];
  const MethodIcon = methodInfo.icon;

  const copyHash = () => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    toast.success('Hash copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnTwitter = () => {
    const text = encodeURIComponent(`🎨 My artwork "${title}" is verified human-made by @vrais_verify!\n\n🔐 Hash: ${hash.slice(0, 16)}...\n✅ Score: ${score}% Human\n\n#VRAIS #HumanArt #AntiAI`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    const text = encodeURIComponent(`My artwork "${title}" has been cryptographically verified as human-created by VRAIS with a ${score}% authenticity score.`);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=https://vrais.com/verify/${hash.slice(0, 16)}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl"
    >
      {/* Header */}
      <div className="p-5 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">Verification Complete</h3>
              <p className="text-slate-400 text-sm">Cryptographic proof generated</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MethodIcon className={`w-5 h-5 ${methodInfo.color}`} />
            <span className="text-slate-300 text-sm font-medium">{methodInfo.label}</span>
          </div>
        </div>
      </div>

      {/* Hash Display */}
      <div className="p-5">
        <div className="mb-4">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Artwork Title</p>
          <p className="text-white font-semibold text-lg">{title}</p>
        </div>

        <div className="mb-4">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Hash Identity (SHA-256)</p>
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-700 font-mono">
            <div className="flex items-start justify-between gap-3">
              <code className="text-cyan-400 text-sm break-all leading-relaxed flex-1">
                {hash}
              </code>
              <button
                onClick={copyHash}
                className="flex-shrink-0 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                title="Copy hash"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/50">
            <p className="text-2xl font-black text-emerald-400">{score}%</p>
            <p className="text-slate-400 text-xs">Human Score</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/50">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Clock className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-white text-xs font-medium">{timestamp}</p>
            <p className="text-slate-400 text-xs">Verified</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/50">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-emerald-400 text-xs font-bold">VERIFIED</p>
            <p className="text-slate-400 text-xs">Status</p>
          </div>
        </div>

        {/* Share Section */}
        <div className="border-t border-slate-700/50 pt-4">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-3">Share Your Proof</p>
          <div className="flex items-center gap-2">
            <button
              onClick={copyHash}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/30 transition-colors"
            >
              <Copy className="w-4 h-4" /> Copy Hash
            </button>
            <button
              onClick={shareOnTwitter}
              className="p-2.5 rounded-xl bg-[#1DA1F2]/20 border border-[#1DA1F2]/30 text-[#1DA1F2] hover:bg-[#1DA1F2]/30 transition-colors"
              title="Share on Twitter"
            >
              <Twitter className="w-4 h-4" />
            </button>
            <button
              onClick={shareOnLinkedIn}
              className="p-2.5 rounded-xl bg-[#0A66C2]/20 border border-[#0A66C2]/30 text-[#0A66C2] hover:bg-[#0A66C2]/30 transition-colors"
              title="Share on LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Verification Link */}
        <div className="mt-4 p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-violet-300 text-xs font-medium mb-0.5">Public Verification Link</p>
              <p className="text-slate-400 text-xs font-mono">vrais.com/verify/{hash.slice(0, 12)}</p>
            </div>
            <button className="p-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 transition-colors">
              <ExternalLink className="w-4 h-4 text-violet-400" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
