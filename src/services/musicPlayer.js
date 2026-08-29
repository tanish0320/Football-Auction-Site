// Dedicated Single-Instance Music Player Engine for OG FIFA & World Cup Anthems

class MusicPlayer {
  constructor() {
    this.musicEnabled = true;
    this.currentTrackIndex = 0;
    this.isPlaying = false;
    this.listeners = new Set();
    this.audio = null;

    // Curated FIFA & World Cup Anthems Playlist
    this.playlist = [
      {
        id: 'waka-waka',
        title: 'Waka Waka (This Time for Africa)',
        artist: 'Shakira',
        game: 'WORLD CUP 2010',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/88/e5/9888e55d-4daf-0e96-480b-a38259013586/mzaf_9048311608369053538.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3e/3a/73/3e3a73da-e19e-b26c-ec19-9da6a5da93fa/mzi.ixhiugev.jpg/100x100bb.jpg'
      },
      {
        id: 'wavin-flag',
        title: "Wavin' Flag",
        artist: "K'naan",
        game: 'WORLD CUP 2010',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/58/e4/72/58e4724f-fd18-a4ae-5c47-65330517e36f/mzaf_5863797952196530684.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/40/0c/c1/400cc179-975f-2176-926c-f804c78fd1e2/00602527454559.rgb.jpg/100x100bb.jpg'
      },
      {
        id: 'we-are-one',
        title: 'We Are One (Ole Ola)',
        artist: 'Pitbull ft. J.Lo',
        game: 'WORLD CUP 2014',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/27/92/a4/2792a496-7e41-acf1-32cd-d1a01b837a35/mzaf_4161525510489966145.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music4/v4/9d/30/bd/9d30bdd8-fa07-5193-3163-804fb2ae5305/886444556958.jpg/100x100bb.jpg'
      },
      {
        id: 'the-nights',
        title: 'The Nights',
        artist: 'Avicii',
        game: 'FIFA 15',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/20/32/b6/2032b6a6-11e6-b49d-d24d-f5ac0e436f93/mzaf_3388554548944023785.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/35/4d/a0/354da058-972b-dcf9-feec-609895ba8cb2/14UMGIM56567.rgb.jpg/100x100bb.jpg'
      },
      {
        id: 'love-me-again',
        title: 'Love Me Again',
        artist: 'John Newman',
        game: 'FIFA 14',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/32/7f/ec/327fecd9-bf70-e81a-20e3-edf74400f742/mzaf_13772080740185305694.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/25/6b/e9/256be99e-84af-eaf9-fe88-9c5d696200f1/00602537672172.rgb.jpg/100x100bb.jpg'
      },
      {
        id: 'copa-de-la-vida',
        title: 'La Copa de la Vida',
        artist: 'Ricky Martin',
        game: 'WORLD CUP 1998',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/35/8e/dc/358edc05-b207-1a6f-f183-bcb2288aad9b/mzaf_12404296569441119115.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4c/86/e0/4c86e052-080e-0cf4-b754-5938dc945c0d/dj.vkypdknq.jpg/100x100bb.jpg'
      },
      {
        id: 'live-it-up',
        title: 'Live It Up',
        artist: 'Nicky Jam ft. Will Smith',
        game: 'WORLD CUP 2018',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8f/bf/58/8fbf582b-1da1-5fb9-6340-bc54399520de/mzaf_13697057789080179025.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b8/dc/bb/b8dcbbd9-a8d0-7cf5-f05a-45504fe32e75/886447132029.jpg/100x100bb.jpg'
      },
      {
        id: 'dreamers',
        title: 'Dreamers',
        artist: 'Jung Kook (BTS)',
        game: 'WORLD CUP 2022',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bd/f0/01/bdf001eb-11ae-5938-6f58-c3f17879c95e/mzaf_16703508095340676722.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/03/c2/c0/03c2c0d5-bb76-e143-847f-52ff6c4c808f/197089992972.png/100x100bb.jpg'
      },
      {
        id: 'hayya-hayya',
        title: 'Hayya Hayya (Better Together)',
        artist: 'Davido, Trinidad Cardona',
        game: 'WORLD CUP 2022',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ed/08/ac/ed08ac95-a7fc-cb70-16bf-04ec2a184bac/mzaf_7482415671746335869.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bc/75/c8/bc75c8e7-ed9a-9741-cec7-246d2a22d4cf/22UMGIM32788.rgb.jpg/100x100bb.jpg'
      },
      {
        id: 'walk',
        title: 'Walk',
        artist: 'Kwabs',
        game: 'FIFA 15',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c2/35/2e/c2352e30-7a1e-d449-6b9d-e658eb015ffc/mzaf_11885035343606363629.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/39/97/e9/3997e92d-92d8-9adb-0e21-bc5e550e4067/825646208180.jpg/100x100bb.jpg'
      },
      {
        id: 'dreaming',
        title: 'Dreaming',
        artist: 'Smallpools',
        game: 'FIFA 14',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/17/36/28/17362899-483d-e210-0f51-aada3638bdfc/mzaf_13339751760666683688.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/02/3e/38/023e3831-8553-6a33-df6a-e408f60e0475/886445052992.jpg/100x100bb.jpg'
      },
      {
        id: 'song-2',
        title: 'Song 2',
        artist: 'Blur',
        game: 'FIFA 98 Classic',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e2/a9/25/e2a925e5-035c-4e1f-41e5-e7029d200642/mzaf_9036647603216322704.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/19/c2/31/19c2313f-9f18-a923-e10f-150c73f4f3ef/5059460328020.jpg/100x100bb.jpg'
      },
      {
        id: 'club-foot',
        title: 'Club Foot',
        artist: 'Kasabian',
        game: 'FIFA 13',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/1d/79/48/1d7948bd-64c3-627f-e64a-99443c2239cb/mzaf_10046672528762995378.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/78/79/5f/78795f47-2caf-314d-960f-9aeb32ba6126/mzi.epfhznil.jpg/100x100bb.jpg'
      },
      {
        id: 'jerk-it-out',
        title: 'Jerk It Out',
        artist: 'Caesars',
        game: 'FIFA 2004',
        previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/83/72/ba/8372badb-8648-797e-541e-b5ca1cb25ef7/mzaf_12609265059274271165.plus.aac.p.m4a',
        artwork: 'https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/36/08/55/36085508-0a77-329e-5d72-f340b9020c58/0724358368659_1401x1401_300dpi.jpg/100x100bb.jpg'
      }
    ];

    if (typeof window !== 'undefined') {
      // Ensure single persistent HTMLAudioElement across hot-reloads
      if (!window.__FIFA_SINGLETON_AUDIO_PLAYER__) {
        window.__FIFA_SINGLETON_AUDIO_PLAYER__ = new Audio();
      }
      this.audio = window.__FIFA_SINGLETON_AUDIO_PLAYER__;
      this.audio.volume = 0.4;
      this.audio.onended = () => {
        if (this.musicEnabled) {
          this.nextTrack();
        }
      };
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn({
      musicEnabled: this.musicEnabled,
      currentTrack: this.getCurrentTrack(),
      isPlaying: this.isPlaying,
      playlist: this.playlist,
      currentIndex: this.currentTrackIndex
    }));
  }

  getCurrentTrack() {
    return this.playlist[this.currentTrackIndex];
  }

  stop() {
    this.isPlaying = false;
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.src = '';
      } catch (e) {}
    }
    this.notify();
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.playTrack(this.currentTrackIndex);
    } else {
      this.stop();
    }
    return this.musicEnabled;
  }

  playTrack(index) {
    if (index >= 0 && index < this.playlist.length) {
      this.currentTrackIndex = index;
    }

    if (!this.musicEnabled || !this.audio) {
      this.stop();
      return;
    }

    const track = this.getCurrentTrack();
    if (!track) return;

    // Hard stop existing audio playback
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch (e) {}

    this.audio.src = track.previewUrl;
    const playPromise = this.audio.play();

    if (playPromise) {
      playPromise.then(() => {
        if (this.musicEnabled) {
          this.isPlaying = true;
        } else {
          this.stop();
        }
        this.notify();
      }).catch(err => {
        console.warn("Audio play wait for browser interaction:", err);
        this.isPlaying = false;
        this.notify();
      });
    }
  }

  nextTrack() {
    const nextIdx = (this.currentTrackIndex + 1) % this.playlist.length;
    this.playTrack(nextIdx);
  }

  selectTrack(index) {
    this.playTrack(index);
  }

  async searchAndAddTrack(query) {
    try {
      const resp = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query + ' fifa world cup soundtrack')}&entity=song&limit=5`);
      const data = await resp.json();
      if (data.results && data.results.length > 0) {
        const item = data.results[0];
        const newTrack = {
          id: item.trackId ? String(item.trackId) : String(Date.now()),
          title: item.trackName,
          artist: item.artistName,
          game: 'WORLD CUP / FIFA OST',
          previewUrl: item.previewUrl,
          artwork: item.artworkUrl100
        };
        this.playlist.unshift(newTrack);
        this.playTrack(0);
        return newTrack;
      }
    } catch (e) {
      console.warn("Search track error:", e);
    }
    return null;
  }
}

export const musicPlayer = new MusicPlayer();
