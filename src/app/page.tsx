'use client';

import { useState } from 'react';
import { getRandomCompliment, getRandomLoadingPhrase } from './lib/compliments';

export default function Home() {
  const [compliment, setCompliment] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [animation, setAnimation] = useState('');

  const generateCompliment = async () => {
    setLoading(true);
    setAnimation('');

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    setCompliment(getRandomCompliment());
    setLoading(false);
    setAnimation('party');
  };

  const copyToClipboard = () => {
    if (compliment) {
      navigator.clipboard.writeText(compliment);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">
          <span className="gradient-text">AI Compliment</span>
          <br />
          Generator 🤖💖
        </h1>
        <p className="text-purple-300 text-lg">
          For developers who deserve some love 💕
        </p>
      </header>

      {/* Main Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-lg w-full glow">
        {/* Compliment Display */}
        <div className="min-h-[120px] flex items-center justify-center mb-8">
          {loading ? (
            <div className="text-center">
              <div className="text-3xl mb-2">🤔</div>
              <p className="text-purple-300 animate-pulse">
                {getRandomLoadingPhrase()}
              </p>
            </div>
          ) : compliment ? (
            <div className={`text-center ${animation === 'party' ? 'party' : ''}`}>
              <p className="text-2xl font-semibold leading-relaxed">
                {compliment}
              </p>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <p className="text-4xl mb-2">👆</p>
              <p>Click the button to get your compliment!</p>
            </div>
          )}
        </div>

        {/* Generate Button */}
        <button
          onClick={generateCompliment}
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : '✨ Generate Compliment'}
        </button>

        {/* Copy Button */}
        {compliment && !loading && (
          <button
            onClick={copyToClipboard}
            className="w-full mt-4 bg-white/20 hover:bg-white/30 text-white font-medium py-3 px-6 rounded-2xl transition-all duration-300"
          >
            📋 Copy to Clipboard
          </button>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-purple-400 text-sm">
        <p>
          Made with 💜 for developers everywhere
        </p>
        <p className="mt-2">
          Star ⭐ on GitHub if you like it!
        </p>
      </footer>
    </div>
  );
}
