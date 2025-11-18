
import { useState, useEffect, useCallback, useRef } from 'react';
import type { AgentConfig, TranscriptMessage } from '../types';

export const useVapi = (agentConfig: AgentConfig) => {
  const [isCalling, setIsCalling] = useState(false);
  const [callStatus, setCallStatus] = useState<'inactive' | 'connecting' | 'active' | 'error'>('inactive');
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const vapiRef = useRef<any>(null);

  useEffect(() => {
    if (window.Vapi) {
      vapiRef.current = new window.Vapi('aef3ff40-74b1-4134-b13e-28f6b7e05fe3');
    }

    const vapi = vapiRef.current;
    if (!vapi) return;

    const onCallStart = () => setCallStatus('active');
    const onCallEnd = () => {
      setCallStatus('inactive');
      setIsCalling(false);
    };
    const onError = (e: any) => {
      console.error('Vapi Error:', e);
      setCallStatus('error');
      setIsCalling(false);
    };
    const onMessage = (message: any) => {
      if (message.type === 'transcript' && message.transcript) {
        const isFinal = message.transcriptType === 'final';
        setTranscript(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.role === message.role && !lastMessage.isFinal) {
            const updatedTranscript = [...prev];
            updatedTranscript[updatedTranscript.length - 1] = { ...lastMessage, text: message.transcript, isFinal };
            return updatedTranscript;
          } else {
            return [...prev, { role: message.role, text: message.transcript, isFinal }];
          }
        });
      }
    };
    
    vapi.on('call-start', onCallStart);
    vapi.on('call-end', onCallEnd);
    vapi.on('error', onError);
    vapi.on('message', onMessage);

    return () => {
      vapi.off('call-start', onCallStart);
      vapi.off('call-end', onCallEnd);
      vapi.off('error', onError);
      vapi.off('message', onMessage);
    };
  }, []);

  const start = useCallback(() => {
    if (vapiRef.current) {
      setCallStatus('connecting');
      setIsCalling(true);
      setTranscript([]);
      vapiRef.current.start({ assistant: agentConfig });
    }
  }, [agentConfig]);

  const stop = useCallback(() => {
    if (vapiRef.current) {
      vapiRef.current.stop();
      setIsCalling(false);
      setCallStatus('inactive');
    }
  }, []);

  const toggleCall = useCallback(() => {
    if (isCalling) {
      stop();
    } else {
      start();
    }
  }, [isCalling, start, stop]);

  return { isCalling, callStatus, transcript, toggleCall };
};
