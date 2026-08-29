import React, { useState, useEffect } from 'react';
import { musicPlayer } from '../services/musicPlayer';
import { audioService } from '../services/audioService';

export const Header = ({ currentScreen, onNavigate, roomCode }) => {
  const [musicState, setMusicState] = useState({
    musicEnabled: musicPlayer.musicEnabled,
    currentTrack: musicPlayer.getCurrentTrack(),
    isPlaying: musicPlayer.isPlaying,
    playlist: musicPlayer.playlist,
    currentIndex: musicPlayer.currentTrackIndex
  });

  const [sfxOn, setSfxOn] = useState(audioService.sfxEnabled);
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const unsubscribe = musicPlayer.subscribe((newState) => {
      setMusicState({ ...newState });
    });
    return () => unsubscribe();
  }, []);

  const handleToggleMusic = () => {
    audioService.playClick();
    musicPlayer.toggleMusic();
  };

  const handleToggleSfx = () => {
    const newState = audioService.toggleSfx();
    setSfxOn(newState);
  };

  const handleNextTrack = () => {
    audioService.playClick();
    musicPlayer.nextTrack();
  };

  const handleSelectTrack = (index) => {
    audioService.playClick();
    musicPlayer.selectTrack(index);
    setShowPlaylistMenu(false);
  };

  const handleSearchSong = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    await musicPlayer.searchAndAddTrack(searchQuery.trim());
    setIsSearching(false);
    setSearchQuery('');
    setShowPlaylistMenu(false);
  };

  const track = musicState.currentTrack;

  return (
    <header className="w-full top-0 border-b border-outline-variant/60 bg-gradient-to-b from-surface-variant to-surface flex justify-between items-center px-margin-mobile md:px-margin-desktop py-2.5 z-50 relative select-none">
      {/* Left Title */}
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => { audioService.playClick(); onNavigate('MAIN_MENU'); }}
      >
        <span className="material-symbols-outlined text-primary-fixed-dim text-3xl group-hover:rotate-12 transition-transform">
          sports_soccer
        </span>
        <div className="flex flex-col">
          <h1 className="font-display-lg text-2xl md:text-3xl text-primary-fixed-dim italic tracking-tighter uppercase leading-none">
            FOOTBALL AUCTION
          </h1>
          <span className="font-headline-lg text-[11px] md:text-xs text-on-surface-variant uppercase tracking-widest leading-none mt-0.5">
            BUILD YOUR DREAM XI
          </span>
        </div>
      </div>

      {/* Center Nav Links */}
      {currentScreen !== 'MAIN_MENU' && (
        <div className="hidden md:flex gap-1 items-center">
          <button 
            onClick={() => { audioService.playClick(); onNavigate('LIVE_AUCTION'); }}
            className={`px-4 py-1.5 font-label-caps text-xs uppercase flex items-center gap-1.5 rounded-DEFAULT transition-all ${
              currentScreen === 'LIVE_AUCTION' 
                ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim bg-surface-container-highest' 
                : 'text-on-surface-variant hover:text-primary-fixed-dim hover:bg-surface-container-highest'
            }`}
          >
            <span className="material-symbols-outlined text-base">gavel</span> AUCTION MARKET
          </button>
          
          <button 
            onClick={() => { audioService.playClick(); onNavigate('RESULTS'); }}
            className={`px-4 py-1.5 font-label-caps text-xs uppercase flex items-center gap-1.5 rounded-DEFAULT transition-all ${
              currentScreen === 'RESULTS' 
                ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim bg-surface-container-highest' 
                : 'text-on-surface-variant hover:text-primary-fixed-dim hover:bg-surface-container-highest'
            }`}
          >
            <span className="material-symbols-outlined text-base">groups</span> MY CLUB / SQUAD
          </button>
        </div>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-2 relative">
        {roomCode && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-surface-container border border-primary-fixed-dim/40 clip-corner-sm">
            <span className="font-label-caps text-[10px] text-on-surface-variant">ROOM:</span>
            <span className="font-stat-value text-sm text-primary-fixed-dim tracking-widest">{roomCode}</span>
          </div>
        )}

        {/* FIFA & World Cup OST Music Player Pill */}
        <div className="relative">
          <button
            onClick={() => { audioService.playClick(); setShowPlaylistMenu(!showPlaylistMenu); }}
            onMouseEnter={() => audioService.playHover()}
            className="px-3 py-1.5 bg-surface-container border border-secondary-fixed-dim/60 hover:border-secondary-fixed-dim text-secondary-fixed-dim transition-all flex items-center gap-2 active:scale-95 clip-corner-sm"
          >
            <span className={`material-symbols-outlined text-base ${musicState.musicEnabled && musicState.isPlaying ? 'animate-pulse text-secondary-fixed-dim' : 'text-on-surface-variant'}`}>
              music_note
            </span>
            <div className="hidden md:flex flex-col text-left leading-none max-w-[150px] truncate">
              <span className="font-label-caps text-[10px] uppercase font-bold truncate">
                {track ? `${track.title} - ${track.artist}` : 'FIFA SOUNDTRACK'}
              </span>
              <span className="font-label-caps text-[8px] text-on-surface-variant uppercase tracking-wider">
                {track ? track.game : 'FIFA & WORLD CUP OST'}
              </span>
            </div>
            <span className="material-symbols-outlined text-sm">arrow_drop_down</span>
          </button>

          {/* Soundtrack Dropdown Playlist Menu */}
          {showPlaylistMenu && (
            <div className="absolute right-0 top-12 w-80 bento-panel border-2 border-secondary-fixed-dim p-3 shadow-2xl z-50 clip-corner">
              <div className="flex justify-between items-center border-b border-outline-variant pb-2 mb-2">
                <span className="font-label-caps text-xs text-secondary-fixed-dim uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">album</span> FIFA & WORLD CUP SOUNDTRACKS
                </span>
                <button 
                  onClick={() => setShowPlaylistMenu(false)} 
                  className="text-on-surface-variant hover:text-error text-xs font-label-caps"
                >
                  CLOSE
                </button>
              </div>

              {/* FIFA OST Search */}
              <form onSubmit={handleSearchSong} className="flex gap-1 mb-2">
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search e.g. Shakira, Wavin Flag..."
                  className="flex-1 bg-surface-container-lowest border border-outline-variant text-xs px-2 py-1 text-on-surface outline-none focus:border-secondary-fixed-dim font-body-md"
                />
                <button 
                  type="submit"
                  disabled={isSearching}
                  className="px-2 py-1 bg-secondary-fixed-dim text-background font-label-caps text-xs uppercase font-bold"
                >
                  {isSearching ? '...' : 'FIND'}
                </button>
              </form>

              {/* Playlist Tracks */}
              <div className="flex flex-col gap-1 max-h-56 overflow-y-auto pr-1">
                {musicState.playlist.map((item, idx) => {
                  const isActive = idx === musicState.currentIndex;
                  return (
                    <button
                      key={item.id || idx}
                      onClick={() => handleSelectTrack(idx)}
                      className={`p-2 text-left flex items-center gap-2.5 transition-all clip-corner-sm ${
                        isActive 
                          ? 'bg-secondary-container/20 border border-secondary-fixed-dim text-secondary-fixed-dim font-bold' 
                          : 'bg-surface-container-low hover:bg-surface-container border border-transparent text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {item.artwork ? (
                        <img src={item.artwork} alt={item.title} className="w-7 h-7 rounded object-cover" />
                      ) : (
                        <span className="material-symbols-outlined text-base">music_note</span>
                      )}
                      <div className="flex-1 truncate">
                        <div className="font-label-caps text-xs uppercase truncate leading-tight">
                          {item.title} - {item.artist}
                        </div>
                        <span className="font-label-caps text-[9px] text-on-surface-variant block uppercase tracking-wider">
                          {item.game}
                        </span>
                      </div>
                      {isActive && musicState.musicEnabled && musicState.isPlaying && (
                        <span className="material-symbols-outlined text-sm text-secondary-fixed-dim animate-pulse">
                          equalizer
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Skip Track Button */}
        <button 
          onClick={handleNextTrack}
          onMouseEnter={() => audioService.playHover()}
          title="Next Track"
          className="px-2.5 py-1.5 font-label-caps text-xs text-on-surface-variant hover:text-secondary-fixed-dim border border-outline-variant bg-surface-container transition-all flex items-center active:scale-95 clip-corner-sm"
        >
          <span className="material-symbols-outlined text-base">skip_next</span>
        </button>

        {/* Music Toggle */}
        <button 
          onClick={handleToggleMusic}
          onMouseEnter={() => audioService.playHover()}
          className={`px-3 py-1.5 font-label-caps text-xs border transition-all flex items-center gap-1.5 active:scale-95 clip-corner-sm ${
            musicState.musicEnabled 
              ? 'border-secondary-fixed-dim text-secondary-fixed-dim bg-surface-container-highest' 
              : 'border-outline-variant text-on-surface-variant bg-surface-container'
          }`}
        >
          <span className="material-symbols-outlined text-base">
            {musicState.musicEnabled ? 'volume_up' : 'volume_off'}
          </span>
          <span className="hidden sm:inline">{musicState.musicEnabled ? 'MUSIC ON' : 'MUSIC OFF'}</span>
        </button>

        {/* SFX Toggle */}
        <button 
          onClick={handleToggleSfx}
          onMouseEnter={() => audioService.playHover()}
          className="px-3 py-1.5 font-label-caps text-xs text-on-surface-variant hover:text-primary-fixed-dim border border-outline-variant hover:border-primary-fixed-dim/60 bg-surface-container transition-all flex items-center gap-1.5 active:scale-95 clip-corner-sm"
        >
          <span className="material-symbols-outlined text-base">
            {sfxOn ? 'graphic_eq' : 'equalizer'}
          </span>
          <span className="hidden sm:inline">{sfxOn ? 'SFX ON' : 'SFX OFF'}</span>
        </button>
      </div>
    </header>
  );
};
