'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ShieldCheck, Award, User, Clock, CheckCircle, Eye, X,
  Layers, GitBranch, Fingerprint, ExternalLink, Download,
  ChevronRight, Sparkles, Ban, Heart, Zap, Timer, Trophy,
  FileCheck, Image as ImageIcon, Calendar, Share2, QrCode
} from 'lucide-react';

// Badge tier configuration
const badgeTiers: Record<string, { label: string; color: string; bg: string; border: string; icon: string }> = {
  diamond: { label: 'Diamond', color: 'text-violet-600', bg: 'bg-gradient-to-br from-violet-100 to-fuchsia-100', border: 'border-violet-300', icon: '💎' },
  gold: { label: 'Gold', color: 'text-amber-600', bg: 'bg-gradient-to-br from-amber-100 to-yellow-100', border: 'border-amber-300', icon: '🥇' },
  silver: { label: 'Silver', color: 'text-slate-500', bg: 'bg-gradient-to-br from-slate-100 to-gray-100', border: 'border-slate-300', icon: '🥈' },
  bronze: { label: 'Bronze', color: 'text-orange-600', bg: 'bg-gradient-to-br from-orange-100 to-amber-100', border: 'border-orange-300', icon: '🥉' },
};

// Method icons mapping
const methodIcons: Record<string, { icon: React.ElementType; label: string; color: string }> = {
  wip: { icon: GitBranch, label: 'WIP Hashing', color: 'text-emerald-500' },
  layer: { icon: Layers, label: 'Layer Analysis', color: 'text-cyan-500' },
  c2pa: { icon: Fingerprint, label: 'C2PA Signature', color: 'text-violet-500' },
};

// Mock profile data
const mockProfile = {
  username: 'ItsMyArt_Saka',
  displayName: 'Saka Artworks',
  bio: 'Digital illustrator specializing in cyberpunk aesthetics and character design. Creating worlds one pixel at a time.',
  avatarUrl: null,
  badge: 'gold',
  humanityScore: 99.8,
  joinedDate: 'January 2026',
  manifesto: 'I believe in the irreplaceable value of human creativity. Every stroke I make carries intention, emotion, and hours of deliberate practice. My art is a conversation between my soul and the canvas—something no algorithm can replicate.',
};

// Mock stats
const mockStats = {
  totalHumanHours: 847,
  platformIntegrity: 100,
  verificationStreak: 12,
  totalWorks: 24,
  totalViews: 15420,
};

// Mock portfolio items
const mockPortfolio = [
  {
    id: '1',
    title: 'Cyberpunk Samurai',
    thumbnail: null,
    methods: ['layer', 'wip'],
    verifiedAt: '2026-01-10',
    humanScore: 99.2,
    forensicTag: 'PSD 47 Layers Validated',
    timeline: [
      { stage: 'Sketch', hash: '8a7f3b...c2e1', timestamp: '10:14 AM' },
      { stage: 'Flat Color', hash: '9b2d4e...f8a3', timestamp: '02:45 PM' },
      { stage: 'Final', hash: 'c3e5f7...1d9b', timestamp: '06:22 PM' },
    ],
  },
  {
    id: '2',
    title: 'Neo Tokyo Skyline',
    thumbnail: null,
    methods: ['layer', 'c2pa'],
    verifiedAt: '2026-01-08',
    humanScore: 98.7,
    forensicTag: 'C2PA + 32 Layers',
    timeline: [
      { stage: 'Sketch', hash: 'f1a2b3...4c5d', timestamp: '09:30 AM' },
      { stage: 'Flat Color', hash: 'e6f7a8...b9c0', timestamp: '01:15 PM' },
      { stage: 'Final', hash: 'd1e2f3...4a5b', timestamp: '05:48 PM' },
    ],
  },
  {
    id: '3',
    title: 'Digital Portrait',
    thumbnail: null,
    methods: ['wip'],
    verifiedAt: '2026-01-05',
    humanScore: 97.5,
    forensicTag: 'WIP Timeline Verified',
    timeline: [
      { stage: 'Sketch', hash: 'a1b2c3...d4e5', timestamp: '11:00 AM' },
      { stage: 'Flat Color', hash: 'f6g7h8...i9j0', timestamp: '03:30 PM' },
      { stage: 'Final', hash: 'k1l2m3...n4o5', timestamp: '07:15 PM' },
    ],
  },
  {
    id: '4',
    title: 'Mecha Guardian',
    thumbnail: null,
    methods: ['layer', 'wip', 'c2pa'],
    verifiedAt: '2026-01-02',
    humanScore: 99.9,
    forensicTag: 'Triple Verified',
    timeline: [
      { stage: 'Sketch', hash: 'x1y2z3...a4b5', timestamp: '08:45 AM' },
      { stage: 'Flat Color', hash: 'c6d7e8...f9g0', timestamp: '12:20 PM' },
      { stage: 'Final', hash: 'h1i2j3...k4l5', timestamp: '04:55 PM' },
    ],
  },
];

import Sidebar from '@/components/dashboard/Sidebar';

// ... (existing constants)

interface PageProps {
  params: Promise<{ username: string }>;
}

export default function ProfilePage({ params }: PageProps) {
  const [selectedWork, setSelectedWork] = useState<typeof mockPortfolio[0] | null>(null);
  const [showQR, setShowQR] = useState(false);
  
  // In real implementation, fetch profile based on params.username
  const profile = mockProfile;
  const stats = mockStats;
  const portfolio = mockPortfolio;
  const currentBadge = badgeTiers[profile.badge];

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#FDFBFF' }}>
      <Sidebar />

      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-[10%] h-[600px] w-[600px] rounded-full bg-violet-200/30 blur-[150px]" />
        <div className="absolute top-1/3 right-[5%] h-[500px] w-[500px] rounded-full bg-cyan-200/25 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[600px] rounded-full bg-emerald-200/20 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #1E1B4B 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <main className="ml-56 min-h-screen relative">
        <div className="relative px-6 lg:px-8 py-8">
        
        {/* Hero Header - The First Impression */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#D8B4FE] via-[#BAE6FD] to-[#9AF6E4] p-8 lg:p-12 shadow-2xl mb-8"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/30 rounded-full blur-2xl" />
          
          <div className="relative flex flex-col lg:flex-row items-center lg:items-start gap-8">
            {/* Avatar & Badge */}
            <div className="relative flex-shrink-0">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl bg-white/80 backdrop-blur-sm flex items-center justify-center text-5xl lg:text-6xl shadow-xl shadow-violet-500/10 border-4 border-white">
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt={profile.displayName} className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <User className="w-16 h-16 lg:w-20 lg:h-20 text-violet-400" />
                )}
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-2">
                <h1 className="text-3xl lg:text-4xl font-black text-slate-900">{profile.displayName}</h1>
                <span className="px-3 py-1 rounded-lg bg-white/60 backdrop-blur-sm text-violet-700 text-sm font-bold flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="h-4 w-4" /> Human Artist
                </span>
              </div>
              <p className="text-violet-700 font-medium mb-4 text-lg">@{profile.username}</p>
              <p className="text-slate-700 max-w-xl mb-6 leading-relaxed font-medium">{profile.bio}</p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {profile.joinedDate}</span>
                </div>
                <button 
                  onClick={() => setShowQR(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/10 hover:bg-slate-900/20 transition-colors text-sm font-bold text-slate-800"
                >
                  <QrCode className="h-4 w-4" /> Proof-of-Soul QR
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/10 hover:bg-slate-900/20 transition-colors text-sm font-bold text-slate-800">
                  <Share2 className="h-4 w-4" /> Share Profile
                </button>
              </div>
            </div>

            {/* Humanity Score - The Big Flex */}
            <div className="flex-shrink-0 text-center">
              <div className="relative">
                <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(30,41,59,0.1)" strokeWidth="10" />
                  <circle
                    cx="60" cy="60" r="52" fill="none"
                    stroke="url(#hqGradient)" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${(profile.humanityScore / 100) * 326.7} 326.7`}
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="hqGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-slate-900">{profile.humanityScore}%</span>
                  <span className="text-xs text-violet-700 font-bold tracking-wider">HQ SCORE</span>
                </div>
              </div>
              <p className="text-xs text-slate-700 font-semibold mt-2">Humanity Quotient</p>
            </div>
          </div>
        </motion.div>

        {/* Statistics Row - The Data Flex */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
        >
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 p-5 text-center shadow-sm hover:shadow-md transition-shadow">
            <Timer className="h-6 w-6 text-violet-500 mx-auto mb-2" />
            <p className="text-2xl font-black text-ink">{stats.totalHumanHours}h</p>
            <p className="text-xs text-slate-500 font-medium">Human Hours</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 p-5 text-center shadow-sm hover:shadow-md transition-shadow">
            <ShieldCheck className="h-6 w-6 text-emerald-500 mx-auto mb-2" />
            <p className="text-2xl font-black text-ink">{stats.platformIntegrity}%</p>
            <p className="text-xs text-slate-500 font-medium">Integrity Score</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 p-5 text-center shadow-sm hover:shadow-md transition-shadow">
            <Zap className="h-6 w-6 text-amber-500 mx-auto mb-2" />
            <p className="text-2xl font-black text-ink">{stats.verificationStreak}</p>
            <p className="text-xs text-slate-500 font-medium">Verify Streak</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 p-5 text-center shadow-sm hover:shadow-md transition-shadow">
            <ImageIcon className="h-6 w-6 text-cyan-500 mx-auto mb-2" />
            <p className="text-2xl font-black text-ink">{stats.totalWorks}</p>
            <p className="text-xs text-slate-500 font-medium">Verified Works</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 p-5 text-center shadow-sm hover:shadow-md transition-shadow col-span-2 md:col-span-1">
            <Eye className="h-6 w-6 text-fuchsia-500 mx-auto mb-2" />
            <p className="text-2xl font-black text-ink">{stats.totalViews.toLocaleString()}</p>
            <p className="text-xs text-slate-500 font-medium">Profile Views</p>
          </div>
        </motion.div>

        {/* The Receipts Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-ink">Verified Portfolio</h2>
              <p className="text-slate-500">Every piece comes with cryptographic proof</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolio.map((work) => (
              <motion.button
                key={work.id}
                onClick={() => setSelectedWork(work)}
                className="group text-left bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-violet-300 transition-all"
                whileHover={{ y: -4 }}
              >
                {/* Thumbnail */}
                <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="h-12 w-12 text-slate-300" />
                  </div>
                  
                  {/* Method badges */}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {work.methods.map((method) => {
                      const m = methodIcons[method];
                      return (
                        <div key={method} className="w-7 h-7 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm" title={m.label}>
                          <m.icon className={`h-4 w-4 ${m.color}`} />
                        </div>
                      );
                    })}
                  </div>

                  {/* Verified stamp */}
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 shadow-lg">
                    <CheckCircle className="h-3 w-3" /> Verified
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-ink mb-1 group-hover:text-violet-600 transition-colors">{work.title}</h3>
                  <p className="text-xs text-slate-500 mb-2">{work.forensicTag}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{work.verifiedAt}</span>
                    <span className="text-xs font-bold text-emerald-600">{work.humanScore}% Human</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Bottom Row - Manifesto & No-Train Zone */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Human Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-2xl border border-violet-200 p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-violet-100 flex items-center justify-center">
                <Heart className="h-5 w-5 text-violet-600" />
              </div>
              <h3 className="font-bold text-ink">Human Manifesto</h3>
            </div>
            <blockquote className="text-slate-600 leading-relaxed italic border-l-4 border-violet-300 pl-4">
              &ldquo;{profile.manifesto}&rdquo;
            </blockquote>
          </motion.div>

          {/* No-Train Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-200 p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-red-100 flex items-center justify-center">
                <Ban className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="font-bold text-ink">No-Train Zone</h3>
            </div>
            <p className="text-slate-600 mb-4">
              This artist has explicitly opted out of AI training. Their work is protected under VRAIS guidelines.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-100 border border-red-200 text-red-700 font-bold text-sm">
              <Ban className="h-4 w-4" />
              My Art is NOT for AI Training
            </div>
          </motion.div>
        </div>

        {/* Proof-of-Soul QR Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm text-center"
        >
          <QrCode className="h-10 w-10 text-violet-500 mx-auto mb-3" />
          <h3 className="font-bold text-ink mb-2">Proof-of-Soul QR</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-4">
            Download this QR code for your business cards or gallery exhibitions. Anyone who scans it will see this verified profile.
          </p>
          <button 
            onClick={() => setShowQR(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold hover:from-violet-700 hover:to-fuchsia-700 transition-colors shadow-lg shadow-violet-500/25"
          >
            <Download className="h-5 w-5" /> Download Identity QR
          </button>
        </motion.div>
      </div>

      {/* Work Detail Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedWork(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-ink">{selectedWork.title}</h2>
                    <p className="text-slate-500">{selectedWork.forensicTag}</p>
                  </div>
                  <button
                    onClick={() => setSelectedWork(null)}
                    className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
                  >
                    <X className="h-6 w-6 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Methods used */}
                <div className="flex gap-2 mb-6">
                  {selectedWork.methods.map((method) => {
                    const m = methodIcons[method];
                    return (
                      <div key={method} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100">
                        <m.icon className={`h-4 w-4 ${m.color}`} />
                        <span className="text-sm font-medium text-slate-600">{m.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Creative Journey Timeline */}
                <h3 className="font-bold text-ink mb-4">Creative Journey</h3>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-500" />
                  <div className="space-y-6">
                    {selectedWork.timeline.map((stage, idx) => (
                      <div key={stage.stage} className="flex gap-4 relative">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-sm font-bold shadow-lg z-10">
                          {idx + 1}
                        </div>
                        <div className="flex-1 bg-slate-50 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-ink">{stage.stage}</span>
                            <span className="text-xs text-slate-400">{stage.timestamp}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <code className="text-xs font-mono text-violet-600 bg-violet-50 px-2 py-1 rounded">SHA-256: {stage.hash}</code>
                            <CheckCircle className="h-4 w-4 text-emerald-500" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Score */}
                <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-emerald-600" />
                    <span className="font-bold text-emerald-700">Authenticity Verified</span>
                  </div>
                  <span className="text-2xl font-black text-emerald-600">{selectedWork.humanScore}%</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QR Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowQR(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowQR(false)}
                className="absolute top-4 right-4 p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5 text-slate-400" />
              </button>

              <h2 className="text-xl font-bold text-ink mb-2">Proof-of-Soul QR</h2>
              <p className="text-slate-500 text-sm mb-6">Scan to verify this artist&apos;s identity</p>

              {/* Placeholder QR */}
              <div className="w-48 h-48 mx-auto mb-6 bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-300">
                <div className="text-center">
                  <QrCode className="h-16 w-16 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">QR Code</p>
                </div>
              </div>

              <p className="text-xs text-slate-400 mb-4">vrais.com/profile/{profile.username}</p>

              <button className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold hover:from-violet-700 hover:to-fuchsia-700 transition-colors">
                <Download className="h-5 w-5" /> Download PNG
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </main>
    </div>
  );
}
