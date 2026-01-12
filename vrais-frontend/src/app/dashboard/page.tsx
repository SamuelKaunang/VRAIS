'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getDashboardStats, DashboardStats, ActivityItem } from '@/services/dashboard';
import { toggleGlazeProtection } from '@/services/protection';
import { toast } from 'sonner';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck, Layers, Award, Upload, Eye, Copy, Check, ExternalLink,
  Bell, Shield, Clock, Home, FileCheck, User, LogOut, Settings,
  Twitter, Instagram, Linkedin, ChevronRight, Sparkles, AlertTriangle,
  GitBranch, Fingerprint, BarChart3
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

// Mock WIP timeline data
const mockWipTimeline = [
  {
    id: '1',
    title: 'Cyberpunk Samurai',
    thumbnail: null,
    stages: { sketch: true, flatColor: true, final: true },
  },
  {
    id: '2',
    title: 'Neo Tokyo Skyline',
    thumbnail: null,
    stages: { sketch: true, flatColor: true, final: true },
    count: 3,
  },
];

// Mock recent activity
const mockRecentActivity = [
  { id: '1', action: 'Verification completed', artwork: 'Cyberpunk Samurai', time: '2 hours ago' },
  { id: '2', action: 'Certificate generated', artwork: 'Neo Tokyo Skyline', time: '5 hours ago' },
  { id: '3', action: 'New artwork uploaded', artwork: 'Digital Portrait #12', time: '1 day ago' },
];

// Mock forensic data
const mockForensicData = {
  layerCount: 47,
  historyDepth: 156,
  nonGenerativeScore: 94,
  suspiciousPatterns: 1,
  complexity: { structure: 95, editing: 75, metadata: 94, patterns: 50 },
};

import Sidebar from '@/components/dashboard/Sidebar';

// Mock WIP timeline data
// ... (existing mock data)

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, logout, user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [glazeEnabled, setGlazeEnabled] = useState(true);
  const [glazeLoading, setGlazeLoading] = useState(false);

  const publicProfileLink = `vrais.com/verify/${user?.username || 'ItsMyArt_Saka'}`;
  const displayUsername = user?.username || 'ItsMyArt_Saka';

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [authLoading, isAuthenticated, router]);

  const copyProfileLink = () => {
    navigator.clipboard.writeText(`https://${publicProfileLink}`);
    setCopiedLink(true);
    toast.success('Link copied to clipboard');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const humanityScore = stats?.reputation_score ?? 0;

  if (authLoading || loading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F8F7FC' }}>
        <div className="animate-pulse text-violet-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7FC' }}>
      {/* Left Sidebar - Fixed */}
      <Sidebar />

      {/* Main Content - with margins for fixed sidebars */}
      <main className="ml-56 mr-72 min-h-screen overflow-auto">
        <div className="p-6 space-y-6">
          {/* Humanity Index Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#D8B4FE] via-[#BAE6FD] to-[#9AF6E4] p-6 shadow-xl"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/30 rounded-full blur-xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/20 rounded-full blur-lg translate-y-1/2 -translate-x-1/4" />
            
            <div className="relative flex items-center gap-8">
              {/* Circular Gauge */}
              <div className="relative flex-shrink-0">
                <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(30,41,59,0.15)" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="42" fill="none"
                    stroke="url(#dashGradient)" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${(humanityScore / 100) * 263.9} 263.9`}
                  />
                  <defs>
                    <linearGradient id="dashGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-slate-800">{humanityScore}%</span>
                  <span className="text-[10px] text-violet-700 font-bold tracking-widest">HUMAN</span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="text-violet-700 text-sm font-semibold mb-1">{displayUsername}&apos;s Sanctum</p>
                <h1 className="text-3xl font-black mb-2 text-slate-900">Humanity Index</h1>
                <p className="text-slate-700 text-sm font-medium mb-4 max-w-md leading-relaxed">
                  Your global reputation score. This represents the verified authenticity of your creative journey.
                </p>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 text-sm font-bold text-white shadow-md">
                    <Check className="w-4 h-4" /> 100% Human Certified
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 text-sm font-bold text-white shadow-md">
                    <Sparkles className="w-4 h-4" /> Top 5% Creator
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Start New Verification */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between"
          >
            <div>
              <h2 className="text-lg font-bold text-ink">Start New Verification</h2>
              <p className="text-slate-500 text-sm">Upload your verification into propination.</p>
            </div>
            <Link
              href="/verify"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              <Upload className="w-4 h-4" /> Upload new
            </Link>
          </motion.div>

          {/* Forensic Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 p-5"
          >
            <h2 className="text-lg font-bold text-ink mb-5">Forensic Breakdown</h2>
            
            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 rounded-xl border border-slate-100">
                <p className="text-3xl font-black text-ink">{mockForensicData.layerCount}</p>
                <p className="text-xs text-slate-500 mt-1">Layers</p>
              </div>
              <div className="text-center p-4 rounded-xl border border-slate-100">
                <p className="text-3xl font-black text-ink">{mockForensicData.historyDepth}</p>
                <p className="text-xs text-slate-500 mt-1">History Depth</p>
              </div>
              <div className="text-center p-4 rounded-xl border border-slate-100">
                <p className="text-3xl font-black text-emerald-600">{mockForensicData.nonGenerativeScore}%</p>
                <p className="text-xs text-slate-500 mt-1">Non-Generative</p>
              </div>
              <div className="text-center p-4 rounded-xl border border-slate-100">
                <p className="text-3xl font-black text-red-500">{mockForensicData.suspiciousPatterns}</p>
                <p className="text-xs text-slate-500 mt-1">Sus Flags</p>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="grid grid-cols-4 gap-6">
              {Object.entries(mockForensicData.complexity).map(([key, value]) => (
                <div key={key}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600 capitalize">{key}</span>
                    <span className="text-sm font-bold text-slate-700">{value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                      style={{ transformOrigin: 'left', width: `${value}%` }}
                      className={`h-full rounded-full ${
                        key === 'patterns' ? 'bg-red-400' : 'bg-violet-500'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline Vault */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl border border-slate-200 p-5"
          >
            <div className="mb-4">
              <h2 className="text-lg font-bold text-ink">Timeline Vault</h2>
              <p className="text-slate-500 text-sm">Your WIP Hashing progress</p>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {mockWipTimeline.map((item) => (
                <div
                  key={item.id}
                  className="flex-shrink-0 w-64 rounded-xl border border-slate-200 overflow-hidden hover:border-violet-300 transition-colors cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="h-24 bg-gradient-to-br from-violet-100 to-fuchsia-100 relative flex items-center justify-center">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-400 to-fuchsia-500" />
                    {item.count && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-violet-500 text-white text-xs font-bold flex items-center justify-center">
                        {item.count}
                      </span>
                    )}
                  </div>
                  
                  {/* Info */}
                  <div className="p-3">
                    <h4 className="font-semibold text-ink text-sm mb-2">{item.title}</h4>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Check className="w-3.5 h-3.5 text-emerald-500" /> Sketch
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Check className="w-3.5 h-3.5 text-emerald-500" /> Flat Color
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Check className="w-3.5 h-3.5 text-emerald-500" /> Final
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Right Sidebar - Fixed */}
      <aside className="fixed right-0 top-0 bottom-0 w-72 bg-white border-l border-slate-200 p-5 space-y-5 overflow-auto z-40">
        {/* Trust Passport */}
        <div>
          <h3 className="font-bold text-ink mb-1">Trust Passport</h3>
          <p className="text-slate-500 text-xs mb-3">Shareable link</p>
          
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 mb-3">
            <code className="flex-1 text-xs font-mono text-slate-600 truncate">{publicProfileLink}</code>
            <button onClick={copyProfileLink} className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors">
              {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
            </button>
            <button className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors">
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#1DA1F2] text-white text-xs font-medium hover:bg-[#1a8cd8] transition-colors">
              <Twitter className="w-3.5 h-3.5" />
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#0A66C2] text-white text-xs font-medium hover:bg-[#094d92] transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="font-bold text-ink mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {mockRecentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-medium">{activity.action}</span> for{' '}
                    <span className="font-semibold text-violet-600">{activity.artwork}</span>
                  </p>
                  <p className="text-[10px] text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Anti-Scrape Shield */}
        <div>
          <h3 className="font-bold text-ink mb-3">Anti-Scrape Shield</h3>
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-600">Glaze Protection</span>
            <button
              onClick={async () => {
                setGlazeLoading(true);
                try {
                  const result = await toggleGlazeProtection(!glazeEnabled);
                  setGlazeEnabled(result.glaze_enabled);
                  toast.success(result.glaze_enabled ? 'Glaze Protection enabled' : 'Glaze Protection disabled');
                } catch (error) {
                  toast.error('Failed to update protection settings');
                } finally {
                  setGlazeLoading(false);
                }
              }}
              disabled={glazeLoading}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                glazeEnabled ? 'bg-emerald-500' : 'bg-slate-300'
              } ${glazeLoading ? 'opacity-50 cursor-wait' : ''}`}
            >
              <span className="absolute top-0.5 left-0.5 text-[8px] text-white font-bold px-1">
                {glazeLoading ? '...' : 'ON'}
              </span>
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                  glazeEnabled ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>
          
          <p className="text-xs text-slate-500 leading-relaxed">
            Glaze Protection applies invisible modifications to your artwork that prevent AI models from learning your style. Your images remain visually identical but are protected from style mimicry.
          </p>
        </div>
      </aside>
    </div>
  );
}
