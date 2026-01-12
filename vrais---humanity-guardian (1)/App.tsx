import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import Footer from './components/Footer';
import BackgroundOrbs from './components/BackgroundOrbs';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Register from './components/Register';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard' | 'login' | 'register'>('landing');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="relative min-h-screen w-full flex flex-col font-sans selection:bg-lilac selection:text-deep">
      {/* Global Background Elements */}
      <BackgroundOrbs />
      
      {view === 'landing' && (
        <>
          <Navbar 
            onLaunch={() => setView('login')} 
            onSignIn={() => setView('login')}
          />
          <main className="flex-grow z-10 flex flex-col gap-24 sm:gap-32 pb-20">
            <Hero />
            <ProblemSection />
            <SolutionSection />
          </main>
          <Footer />
        </>
      )}

      {view === 'login' && (
        <Login 
          onLogin={() => setView('dashboard')} 
          onRegisterClick={() => setView('register')}
          onBack={() => setView('landing')}
        />
      )}

      {view === 'register' && (
        <Register 
          onRegister={() => setView('dashboard')} 
          onLoginClick={() => setView('login')}
          onBack={() => setView('landing')}
        />
      )}

      {view === 'dashboard' && (
        <Dashboard />
      )}
    </div>
  );
};

export default App;