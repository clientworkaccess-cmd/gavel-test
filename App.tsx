
import React, { useState, useCallback } from 'react';
import SignupForm from './components/SignupForm';
import JobForm from './components/JobForm';
import VoiceAgentUI from './components/VoiceAgentUI';
import LoadingSpinner from './components/LoadingSpinner';
import type { SignupData, JobDetailsData, AgentConfig } from './types';

type AppState = 'signup' | 'jobForm' | 'loading' | 'voiceAgent';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('signup');
  const [userData, setUserData] = useState<SignupData | null>(null);
  const [agentConfig, setAgentConfig] = useState<AgentConfig | null>(null);

  const handleSignupSubmit = useCallback((data: SignupData) => {
    setUserData(data);
    setAppState('jobForm');
  }, []);

  const handleJobFormSubmit = useCallback(async (jobData: JobDetailsData) => {
    if (!userData) return;
    setAppState('loading');
    try {
      const payload = {
        name: userData.name,
        email: userData.email,
        jobCategory: userData.jobCategory,
        jobPosition: jobData.jobPosition,
        language: jobData.language,
      };
      
      const response = await fetch('https://n8n.srv927950.hstgr.cloud/webhook/voice-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }

      const agentConfigs: AgentConfig[] = await response.json();
      
      if (agentConfigs && agentConfigs.length > 0) {
        setAgentConfig(agentConfigs[0]);
        setAppState('voiceAgent');
      } else {
        throw new Error('Invalid agent configuration received');
      }
    } catch (error) {
      console.error("Failed to fetch agent config:", error);
      alert('Failed to start the session. Please check the details and try again.');
      setAppState('jobForm'); 
    }
  }, [userData]);

  const renderContent = () => {
    switch (appState) {
      case 'signup':
        return <SignupForm onSubmit={handleSignupSubmit} />;
      case 'jobForm':
        return <JobForm onSubmit={handleJobFormSubmit} />;
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <LoadingSpinner />
            <p className="mt-4 text-lg text-gray-300">Generating your session, please wait...</p>
          </div>
        );
      case 'voiceAgent':
        return agentConfig ? <VoiceAgentUI agentConfig={agentConfig} /> : null;
      default:
        return <SignupForm onSubmit={handleSignupSubmit} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
