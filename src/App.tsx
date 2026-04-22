import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Calculator from './pages/Calculator';
import History from './pages/History';
import Toolbox from './pages/Toolbox';
import Settings from './pages/Settings';
import BottomNav from './components/BottomNav';
import { AppProvider } from './context/AppContext';

function App() {
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);

  useEffect(() => {
    const savedFontSize = localStorage.getItem('fontSize') as 'small' | 'medium' | 'large';
    const savedVoice = localStorage.getItem('voiceEnabled') === 'true';
    const savedVibration = localStorage.getItem('vibrationEnabled') !== 'false';
    if (savedFontSize) setFontSize(savedFontSize);
    setVoiceEnabled(savedVoice);
    setVibrationEnabled(savedVibration);
  }, []);

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('voiceEnabled', String(voiceEnabled));
    localStorage.setItem('vibrationEnabled', String(vibrationEnabled));
  }, [fontSize, voiceEnabled, vibrationEnabled]);

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'small': return 'text-sm';
      case 'large': return 'text-lg';
      default: return 'text-base';
    }
  };

  return (
    <AppProvider>
      <div className={`h-screen bg-gray-50 ${getFontSizeClass()}`}>
        <HashRouter>
          <div className="h-full pb-16">
            <Routes>
              <Route path="/" element={<Calculator voiceEnabled={voiceEnabled} vibrationEnabled={vibrationEnabled} />} />
              <Route path="/history" element={<History />} />
              <Route path="/toolbox" element={<Toolbox />} />
              <Route path="/settings" element={<Settings fontSize={fontSize} setFontSize={setFontSize} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} vibrationEnabled={vibrationEnabled} setVibrationEnabled={setVibrationEnabled} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <BottomNav />
        </HashRouter>
      </div>
    </AppProvider>
  );
}

export default App;