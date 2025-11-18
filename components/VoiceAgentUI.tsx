
import React, { useRef, useEffect } from 'react';
import { useVapi } from '../hooks/useVapi';
import type { AgentConfig, TranscriptMessage } from '../types';

interface VoiceAgentUIProps {
  agentConfig: AgentConfig;
}

const MicrophoneIcon: React.FC<{ isCalling: boolean, status: string }> = ({ isCalling, status }) => {
  const isConnecting = status === 'connecting';
  const isActive = status === 'active';

  return (
    <svg className={`w-12 h-12 transition-colors ${isCalling ? 'text-red-500' : 'text-purple-400'}`} viewBox="0 0 24 24" fill="currentColor">
      {isCalling ? (
        <path d="M6 18.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 1 0v7a.5.5 0 0 1-.5.5Z M18 18.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 1 0v7a.5.5 0 0 1-.5.5Z M10 18.5a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 1 0v11a.5.5 0 0 1-.5.5Z M14 18.5a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 1 0v11a.5.5 0 0 1-.5.5Z M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3Z" />
      ) : (
        <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
      )}
      {isActive && <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(192, 132, 252, 0.7); }
          50% { box-shadow: 0 0 0 20px rgba(192, 132, 252, 0); }
        }
      `}</style>}
    </svg>
  );
};

const TranscriptView: React.FC<{ transcript: TranscriptMessage[] }> = ({ transcript }) => {
    const endOfMessagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [transcript]);

    return (
        <div className="flex-grow bg-gray-800 rounded-lg p-4 space-y-4 overflow-y-auto h-64 md:h-80">
            {transcript.length === 0 && <p className="text-gray-400 text-center">Conversation will appear here...</p>}
            {transcript.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg ${msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-600 text-white'}`}>
                        <span className="font-bold capitalize">{msg.role === 'assistant' ? 'Stacey' : 'You'}: </span>
                        <span>{msg.text}</span>
                    </div>
                </div>
            ))}
            <div ref={endOfMessagesRef} />
        </div>
    );
}

const VoiceAgentUI: React.FC<VoiceAgentUIProps> = ({ agentConfig }) => {
  const { isCalling, callStatus, transcript, toggleCall } = useVapi(agentConfig);
  
  const getStatusText = () => {
    switch (callStatus) {
      case 'inactive': return 'Press the button to start the interview';
      case 'connecting': return 'Connecting...';
      case 'active': return 'Interview in progress...';
      case 'error': return 'An error occurred. Please try again.';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto bg-gray-900 rounded-lg p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-purple-400">AI Recruiter: {agentConfig.name}</h2>
        <p className="text-gray-400 mt-2">{getStatusText()}</p>
      </div>
      
      <TranscriptView transcript={transcript} />

      <div className="flex flex-col items-center justify-center pt-4">
        <button
          onClick={toggleCall}
          className={`relative flex items-center justify-center w-24 h-24 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/50 ${isCalling ? 'bg-red-500/20' : 'bg-purple-500/20'}`}
          style={callStatus === 'active' ? { animation: 'pulse 2s infinite' } : {}}
          aria-label={isCalling ? 'End Call' : 'Start Call'}
        >
          <MicrophoneIcon isCalling={isCalling} status={callStatus} />
        </button>
        <p className="mt-4 text-sm text-gray-400">{isCalling ? 'Press to End Call' : 'Press to Start Call'}</p>
      </div>
    </div>
  );
};

export default VoiceAgentUI;
