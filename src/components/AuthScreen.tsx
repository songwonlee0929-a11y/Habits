import React, { useState } from "react";
import { useGame } from "../context/GameContext";
import { isFirebaseEnabled } from "../lib/firebase";

export default function AuthScreen() {
  const { registerUser, loginUser, loginWithGoogle, playAsGuest, isFirebaseLoading } = useGame();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [showGuestPrompt, setShowGuestPrompt] = useState(false);

  const avatars = [
    {
      name: "Obsidian Knight",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyjGHimBhhEjHtud1x2l9HRllqiUBcRVKsvyCCDrOJEZuu5HguSWZUdrNfUIyoIjV9LnWeNAAdtKCT339cMJ5XTJo7Dzg7RH5RI0b9Mpt20SF6fzlx2DYom3ll0XbR7wNt8VjW7ZAJUdQJ7obfB298wdSoXr7TfTE7Wt_FMCCEAMuRak6znVpkK9iUMWNfRF8dDODD6bzX-FhHCrXRTh-nM6v-fIL8m_CdmJA0Z5XLy8Xp6VTSEICAg1CCcX4wZPQZ9K5KPCNAkKFF"
    },
    {
      name: "Astral Paladin",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDK9h7PK8FarHGFcOG9zjvI-XxzmTbRAhMU7i8whb2hRZXw-PRF89WxYdfMtTMjzjMDBuyXC7865L4hFJmITY_t4ie0kDQHVcWPNTYg59IGg2k408jgt0q6I3j7ik_rFg_eOjTq-KrZc6kX61kyYNiwYtJZ0WIFhfFThgygBQgnCLqiq5FZQ9xM2lBWPLfsTqyzlFsvqTiOZnrspu8wTM-hCA0k-vzNIMnESQN4ivBFkSxk6-nLY_9dhDanGmRbKxZ3CDWCDHaI1O2N"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      if (isSignUp) {
        if (!name.trim()) {
          throw new Error("You must name your hero to begin your quest!");
        }
        await registerUser(email, password, name);
      } else {
        await loginUser(email, password);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "The arcane door remained shut. Check credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setErrorMsg("");
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to establish a bond with Google.");
    }
  };

  const handleGuestPlay = () => {
    if (!guestName.trim()) {
      setErrorMsg("Please specify a nickname for Prince Lucien's journal.");
      return;
    }
    playAsGuest(guestName);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs9sshugJ7sy6wWQFjDN_O56cgU2NdbrUOrUrNihFwaPXu8pySxH30qYDM_qTinkR_m8NPwgijfNy1vIAn12pN9WhrwWWNei9hDTwu0nODg31GB9KzT1u7tKrjAZfzLDuj-J09QYxK1FisXgbzWHmzCvEi8R_y8xIlCfH5aZYdyUGcl3YDya2KNOT_404mFBruKgrsoctITHD42rvlvmIhPiqGNpHTcyia3Tr8D_R4DD7hCRhmVPgqjQKIL42VpVbtmQUx2eif3kE3" 
          alt="Cinematic Shadow Entrance" 
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/85 to-surface/40"></div>
      </div>

      <div className="w-full max-w-md relative z-10 space-y-8 animate-fade-in">
        {/* Banner Header Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-secondary-gold/60 bg-surface-container/60 shadow-[0_0_20px_rgba(236,192,119,0.3)]">
            <span className="material-symbols-outlined text-middle text-5xl text-secondary-gold" style={{ fontVariationSettings: "'FILL' 1" }}>castle</span>
          </div>
          <h1 className="font-serif text-5xl text-secondary-gold tracking-widest font-bold">LUCIEN'S JOURNEY</h1>
          <p className="font-rune text-on-surface-variant text-xs uppercase tracking-widest">A Fantasy RPG Habit Tracker Sanctum</p>
        </div>

        {/* Auth Forms / Guest prompts */}
        <div className="glass-panel rounded-2xl p-8 glow-gold relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-gold/5 rounded-full blur-3xl"></div>

          {errorMsg && (
            <div className="bg-health-red/10 border border-health-red/30 rounded-lg p-3 text-xs text-health-red text-center mb-6">
              ⚠️ {errorMsg}
            </div>
          )}

          {!showGuestPrompt ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="font-serif text-2xl text-on-surface text-center font-semibold">
                {isSignUp ? "Forge New Hero Profile" : "Recalls Your Chronicle"}
              </h2>

              {isSignUp && (
                <div className="space-y-2">
                  <label className="font-rune text-[11px] text-on-surface-variant tracking-wider uppercase block">Hero Nickname</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Prince Lucien II" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 font-sans text-sm text-on-surface focus:outline-none focus:border-secondary-gold/50 transition-colors"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="font-rune text-[11px] text-on-surface-variant tracking-wider uppercase block">Scroll Email Address</label>
                <input 
                  type="email" 
                  placeholder="hero@kingdom.rpg" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 font-sans text-sm text-on-surface focus:outline-none focus:border-secondary-gold/50 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="font-rune text-[11px] text-on-surface-variant tracking-wider uppercase block">Arcane Password Code</label>
                <input 
                  type="password" 
                  placeholder="******" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 font-sans text-sm text-on-surface focus:outline-none focus:border-secondary-gold/50 transition-colors"
                />
              </div>

              {isSignUp && (
                <div className="space-y-3">
                  <label className="font-rune text-[11px] text-on-surface-variant tracking-wider uppercase block text-center">Inception Avatar Appearance</label>
                  <div className="grid grid-cols-2 gap-4">
                    {avatars.map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatarIndex(idx)}
                        className={`flex flex-col items-center p-2 rounded-xl border transition-all ${avatarIndex === idx ? 'border-secondary-gold bg-secondary-gold/10 scale-105 shadow-[0_0_10px_rgba(236,192,119,0.2)]' : 'border-outline-variant/20 hover:border-outline-variant/60'}`}
                      >
                        <img src={av.url} alt={av.name} className="w-14 h-14 rounded-full object-cover border border-secondary-gold/20" referrerPolicy="no-referrer" />
                        <span className="font-rune text-[10px] text-on-surface mt-1">{av.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-secondary-gold to-dark-gold text-surface font-rune font-bold text-center tracking-widest uppercase shadow-[0_4px_15px_rgba(236,192,119,0.3)] active:scale-95 transition-transform"
              >
                {isLoading ? "Inciting Magic..." : isSignUp ? "Forge Hero" : "Enter Kingdom"}
              </button>

              <div className="relative py-2 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-outline-variant/20"></div>
                </div>
                <span className="bg-[#1e1c27] px-3 font-rune text-[10px] text-on-surface-variant uppercase relative z-10 z-index">Alternative Gates</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {isFirebaseEnabled && (
                  <button 
                    type="button" 
                    onClick={handleGoogleAuth}
                    className="flex items-center justify-center gap-2 h-11 border border-outline-variant/30 hover:border-secondary-gold/40 rounded-xl font-rune text-[11px] text-on-surface uppercase transition-all active:scale-95"
                  >
                    <span className="material-symbols-outlined text-sm text-secondary-gold">globe</span> Google Gate
                  </button>
                )}
                
                <button
                  type="button"
                  onClick={() => setShowGuestPrompt(true)}
                  className={`flex items-center justify-center gap-2 h-11 border border-outline-variant/30 hover:border-secondary-gold/40 rounded-xl font-rune text-[11px] text-on-surface uppercase transition-all active:scale-95 ${!isFirebaseEnabled ? 'col-span-2' : ''}`}
                >
                  <span className="material-symbols-outlined text-sm text-secondary-gold">person_outline</span> Play as Guest
                </button>
              </div>

              <div className="text-center">
                <button 
                  type="button" 
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="font-rune text-[11px] text-secondary-gold hover:underline uppercase tracking-wider"
                >
                  {isSignUp ? "Already recorded? Sign In to Portal" : "No Chronicle? Register New prince avatar"}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-on-surface text-center font-semibold">Enter the Realm as Guest</h2>
              <p className="font-sans text-xs text-on-surface-variant text-center leading-relaxed">
                Start your adventure instantly without user credential limits. Progress will save locally in your current crystal mirror (Browser local storage).
              </p>

              <div className="space-y-2">
                <label className="font-rune text-[11px] text-on-surface-variant tracking-wider uppercase block">Character Name</label>
                <input 
                  type="text" 
                  placeholder="Prince Lucien" 
                  value={guestName} 
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 font-sans text-sm text-on-surface focus:outline-none focus:border-secondary-gold/50 transition-colors"
                />
              </div>

              <button 
                type="button" 
                onClick={handleGuestPlay}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-secondary-gold to-dark-gold text-surface font-rune font-bold text-center tracking-widest uppercase shadow-[0_4px_15px_rgba(236,192,119,0.3)] active:scale-95 transition-transform"
              >
                Inceit Offline Quest
              </button>

              <div className="text-center">
                <button 
                  type="button" 
                  onClick={() => setShowGuestPrompt(false)}
                  className="font-rune text-[11px] text-secondary-gold hover:underline uppercase tracking-wider"
                >
                  Return to Main Authorization
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
