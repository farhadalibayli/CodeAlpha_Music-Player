import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, List, Shuffle, Repeat, Music2, X } from 'lucide-react';

const playlist = [
  {
    id: 1,
    title: 'Ambient Dreams',
    artist: 'Digital Soundscape',
    cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 2,
    title: 'Electronic Waves',
    artist: 'Synth Masters',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 3,
    title: 'Sunset Melody',
    artist: 'Chill Vibes',
    cover: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    title: 'Night Journey',
    artist: 'Urban Beats',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 5,
    title: 'Morning Light',
    artist: 'Acoustic Dreams',
    cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    color: 'from-yellow-500 to-orange-500'
  }
];

export function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const audioRef = useRef(null);
  const isLoadingRef = useRef(false);

  const currentSong = playlist[currentSongIndex];

  // Handle song change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    isLoadingRef.current = true;
    audio.load();

    const handleCanPlay = () => {
      isLoadingRef.current = false;
      if (isPlaying) {
        audio.play().catch(error => {
          console.error('Error playing audio:', error);
          setIsPlaying(false);
        });
      }
    };

    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [currentSongIndex]);

  // Load audio metadata
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
    };

    const setAudioTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play().catch(error => {
          console.error('Error playing audio:', error);
        });
      } else if (autoplay) {
        handleNext();
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [autoplay, repeat]);

  // Handle play/pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isLoadingRef.current) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          if (error.name !== 'AbortError') {
            console.error('Error playing audio:', error);
          }
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Handle volume
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (shuffle) {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * playlist.length);
      } while (newIndex === currentSongIndex && playlist.length > 1);
      setCurrentSongIndex(newIndex);
    } else {
      setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  const handlePrevious = () => {
    if (currentTime > 3) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
    } else {
      setCurrentSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    }
  };

  const handleProgressChange = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const selectSong = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const progressPercentage = (currentTime / duration) * 100 || 0;

  return (
    <div className="relative w-full max-w-6xl">
      {/* Main Player Container */}
      <div className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        
        {/* Background Gradient Effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentSong.color} opacity-20 blur-3xl transition-all duration-1000`} />
        
        <div className="relative grid md:grid-cols-2 gap-8 p-8">
          {/* Left Section - Album Art & Visualizer */}
          <div className="space-y-6">
            {/* Album Cover with Vinyl Effect */}
            <div className="relative group">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                {/* Spinning vinyl effect when playing */}
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${currentSong.color} transition-transform duration-300 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }}>
                  <div className="absolute inset-4 rounded-full bg-slate-900" />
                  <div className="absolute inset-12 rounded-full bg-gradient-to-br from-slate-800 to-slate-900" />
                </div>
                
                {/* Album Cover */}
                <div className={`relative w-full h-full transition-transform duration-300 ${isPlaying ? 'scale-95' : 'scale-100'}`}>
                  <img
                    src={currentSong.cover}
                    alt={currentSong.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Play/Pause Overlay */}
                <button
                  onClick={togglePlayPause}
                  className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
                >
                  <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transform hover:scale-110 transition-transform shadow-xl">
                    {isPlaying ? (
                      <Pause size={36} className="text-slate-900" fill="currentColor" />
                    ) : (
                      <Play size={36} className="text-slate-900 ml-1" fill="currentColor" />
                    )}
                  </div>
                </button>
              </div>

              {/* Audio Visualizer */}
              {isPlaying && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1 items-end h-12">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 bg-gradient-to-t ${currentSong.color} rounded-full animate-pulse`}
                      style={{
                        height: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '0.8s'
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Song Info */}
            <div className="text-center space-y-2 mt-8">
              <h1 className="text-white">{currentSong.title}</h1>
              <p className="text-white/60">{currentSong.artist}</p>
            </div>
          </div>

          {/* Right Section - Controls */}
          <div className="flex flex-col justify-between">
            {/* Top Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2">
                <button
                  onClick={() => setShuffle(!shuffle)}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    shuffle
                      ? 'bg-gradient-to-br ' + currentSong.color + ' text-white shadow-lg'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Shuffle size={18} />
                </button>
                
                <button
                  onClick={() => setRepeat(!repeat)}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    repeat
                      ? 'bg-gradient-to-br ' + currentSong.color + ' text-white shadow-lg'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Repeat size={18} />
                </button>
              </div>

              <button
                onClick={() => setShowPlaylist(!showPlaylist)}
                className={`p-3 rounded-xl transition-all duration-300 ${
                  showPlaylist
                    ? 'bg-gradient-to-br ' + currentSong.color + ' text-white shadow-lg'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <List size={18} />
              </button>
            </div>

            {/* Progress Section */}
            <div className="space-y-6 flex-1 flex flex-col justify-center">
              {/* Custom Progress Bar */}
              <div className="space-y-3">
                <div className="relative group">
                  {/* Progress Track */}
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                    {/* Progress Fill */}
                    <div
                      className={`h-full bg-gradient-to-r ${currentSong.color} transition-all duration-150 relative`}
                      style={{ width: `${progressPercentage}%` }}
                    >
                      {/* Glow Effect */}
                      <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r ${currentSong.color} rounded-full blur-xl opacity-60`} />
                    </div>
                  </div>
                  
                  {/* Custom Slider Input */}
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleProgressChange}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
                  />
                  
                  {/* Interactive Thumb */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-150"
                    style={{ left: `calc(${progressPercentage}% - 8px)` }}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full shadow-lg transform group-hover:scale-150 transition-transform`}>
                      <div className={`absolute inset-0 bg-gradient-to-br ${currentSong.color} rounded-full animate-ping opacity-75`} />
                    </div>
                  </div>
                </div>

                {/* Time Display */}
                <div className="flex justify-between text-white/60">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Main Controls */}
              <div className="flex items-center justify-center gap-4 py-8">
                <button
                  onClick={handlePrevious}
                  className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10"
                >
                  <SkipBack size={24} />
                </button>
                
                <button
                  onClick={togglePlayPause}
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${currentSong.color} text-white flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-2xl relative overflow-hidden group`}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition-colors duration-300" />
                  {isPlaying ? (
                    <Pause size={36} fill="currentColor" className="relative z-10" />
                  ) : (
                    <Play size={36} fill="currentColor" className="ml-1 relative z-10" />
                  )}
                  {/* Pulse Ring */}
                  {isPlaying && (
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${currentSong.color} animate-ping opacity-30`} />
                  )}
                </button>
                
                <button
                  onClick={handleNext}
                  className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10"
                >
                  <SkipForward size={24} />
                </button>
              </div>

              {/* Volume Control */}
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <button
                    onClick={toggleMute}
                    className="text-white/80 hover:text-white transition-colors p-2"
                  >
                    {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>
                  
                  {/* Custom Volume Slider */}
                  <div className="flex-1 relative group">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                      <div
                        className={`h-full bg-gradient-to-r ${currentSong.color} transition-all duration-150`}
                        style={{ width: `${isMuted ? 0 : volume}%` }}
                      />
                    </div>
                    
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
                    />
                    
                    <div
                      className="absolute top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-150"
                      style={{ left: `calc(${isMuted ? 0 : volume}% - 6px)` }}
                    >
                      <div className="w-3 h-3 bg-white rounded-full shadow-lg transform group-hover:scale-150 transition-transform" />
                    </div>
                  </div>
                  
                  <span className="text-white/60 w-12 text-right">{isMuted ? 0 : Math.round(volume)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Modal */}
      {showPlaylist && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowPlaylist(false)}>
          <div className="bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="text-white flex items-center gap-2">
                  <Music2 size={24} />
                  Playlist
                </h2>
                <p className="text-white/60">{playlist.length} songs</p>
              </div>
              
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-white/60 cursor-pointer hover:text-white transition-colors">
                  <input
                    type="checkbox"
                    checked={autoplay}
                    onChange={(e) => setAutoplay(e.target.checked)}
                    className="w-4 h-4 rounded accent-purple-500"
                  />
                  <span>Autoplay</span>
                </label>
                
                <button
                  onClick={() => setShowPlaylist(false)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            {/* Playlist Items */}
            <div className="p-4 space-y-2 overflow-y-auto max-h-[calc(80vh-120px)] custom-scrollbar">
              {playlist.map((song, index) => (
                <button
                  key={song.id}
                  onClick={() => selectSong(index)}
                  className={`w-full group relative overflow-hidden rounded-xl transition-all duration-300 ${
                    index === currentSongIndex
                      ? 'bg-gradient-to-r ' + song.color + ' shadow-lg scale-[1.02]'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {/* Background Animation */}
                  {index === currentSongIndex && isPlaying && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  )}
                  
                  <div className="relative flex items-center gap-4 p-4">
                    {/* Album Cover */}
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-lg">
                      <img
                        src={song.cover}
                        alt={song.title}
                        className="w-full h-full object-cover"
                      />
                      {index === currentSongIndex && isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                          <div className="flex gap-0.5 items-end h-6">
                            <div className="w-1 bg-white animate-pulse" style={{ height: '40%' }} />
                            <div className="w-1 bg-white animate-pulse" style={{ height: '100%', animationDelay: '0.2s' }} />
                            <div className="w-1 bg-white animate-pulse" style={{ height: '60%', animationDelay: '0.4s' }} />
                            <div className="w-1 bg-white animate-pulse" style={{ height: '80%', animationDelay: '0.3s' }} />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Song Info */}
                    <div className="flex-1 text-left min-w-0">
                      <div className={`truncate transition-colors ${
                        index === currentSongIndex ? 'text-white' : 'text-white/90 group-hover:text-white'
                      }`}>
                        {song.title}
                      </div>
                      <div className={`truncate transition-colors ${
                        index === currentSongIndex ? 'text-white/80' : 'text-white/50 group-hover:text-white/70'
                      }`}>
                        {song.artist}
                      </div>
                    </div>
                    
                    {/* Playing Indicator */}
                    {index === currentSongIndex && (
                      <div className={`px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center gap-2`}>
                        {isPlaying ? (
                          <>
                            <div className="w-1 h-1 rounded-full bg-white animate-pulse" />
                            <span>Playing</span>
                          </>
                        ) : (
                          <span>Paused</span>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={currentSong.audio} />
    </div>
  );
}
