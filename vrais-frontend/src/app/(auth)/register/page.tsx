'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import AuthLayout from '@/components/auth/AuthLayout';
import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#1E1B4B' }}>
        <div className="animate-pulse text-white">Loading...</div>
      </div>
    );
  }

  // If authenticated, don't render the form (will redirect)
  if (isAuthenticated) {
    return null;
  }

  return (
    <AuthLayout
      title="Join the Resistance"
      subtitle="Create an account to protect your creative legacy"
      footerText="Already have an account?"
      footerLink={{ text: 'Sign In', href: '/login' }}
    >
      <RegisterForm />
    </AuthLayout>
  );
}
