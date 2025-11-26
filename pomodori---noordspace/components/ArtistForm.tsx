import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export const ArtistForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send data to a backend
  };

  if (submitted) {
    return (
      <div className="bg-pomodoro-green text-white p-12 text-center raw-border rotate-1">
        <h3 className="text-4xl font-black mb-4">WE HEAR YOU.</h3>
        <p className="text-xl font-serif">The tomato has received your signal. We will be in touch.</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute -top-10 -left-10 w-24 h-24 bg-pomodoro-red rounded-full animate-pulse z-0 hidden md:block"></div>
      
      <form onSubmit={handleSubmit} className="relative z-10 bg-black/40 backdrop-blur-sm p-8 border-4 border-pomodoro-red space-y-6">
        <div className="flex items-center gap-4 mb-8">
            <Sparkles className="w-8 h-8 text-pomodoro-red" />
            <h3 className="text-3xl font-black uppercase italic text-white">Open Call: Creators</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="font-mono text-sm text-pomodoro-red uppercase font-bold">Artist / Collective Name</label>
            <input required type="text" className="w-full p-3 brutalist-input" placeholder="e.g. The Red Brigade" />
          </div>
          <div className="space-y-2">
            <label className="font-mono text-sm text-pomodoro-red uppercase font-bold">Contact Email</label>
            <input required type="email" className="w-full p-3 brutalist-input" placeholder="hello@rebellion.com" />
          </div>
        </div>

        <div className="space-y-2">
            <label className="font-mono text-sm text-pomodoro-red uppercase font-bold">Discipline</label>
            <select className="w-full p-3 brutalist-input bg-pomodoro-blue">
                <option>Visual Arts & Installation</option>
                <option>Performance & Dance</option>
                <option>Sonic / Music / DJ</option>
                <option>Culinary Experimentation</option>
                <option>Other / Unclassifiable</option>
            </select>
        </div>

        <div className="space-y-2">
            <label className="font-mono text-sm text-pomodoro-red uppercase font-bold">Show us your work (Link)</label>
            <input type="url" className="w-full p-3 brutalist-input" placeholder="Instagram / Soundcloud / Portfolio" />
        </div>

        <div className="space-y-2">
            <label className="font-mono text-sm text-pomodoro-red uppercase font-bold">Why Pomodori?</label>
            <textarea required rows={4} className="w-full p-3 brutalist-input" placeholder="Tell us how you break the norm..."></textarea>
        </div>

        <button type="submit" className="w-full bg-pomodoro-red text-white font-black text-2xl py-4 hover:bg-white hover:text-pomodoro-red transition-colors border-4 border-transparent hover:border-pomodoro-red">
            SUBMIT PROPOSAL
        </button>
      </form>
    </div>
  );
};