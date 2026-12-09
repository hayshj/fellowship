import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SpotifyIcon from '../assets/icons/spotify.svg';
import YoutubeIcon from '../assets/icons/youtube.svg';
import AppleMusicIcon from '../assets/icons/applemusic.svg';
import Logo from '../assets/FC-Logo-Resized-300x76.png';
import Cassette from '../assets/christmas-music-cassette.gif';
import './ChristmasMusic.css';

const playlists = [
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/playlist/1ql4VPOWMhzRthCEGfGk86?si=R5o_CUWrRT6Nb0dlq5rbnQ&utm_source=sms',
    icon: <img src={SpotifyIcon} width="26" height="26" alt="" aria-hidden="true" />,
  },
  {
    name: 'Apple Music',
    href: 'https://music.apple.com/us/playlist/christmas-at-fellowship-behind-the-music/pl.u-06oxxNxt24zGMM',
    icon: <img src={AppleMusicIcon} width="26" height="26" alt="" aria-hidden="true" />,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/playlist?list=PLXnXKDK_hIpo&si=MQCr3NkFjDNwR2xM',
    icon: <img src={YoutubeIcon} width="26" height="26" alt="" aria-hidden="true" />,
  },
];

export default function ChristmasMusic() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Christmas Playlists | Behind the Music | Fellowship Church';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <main className="christmas-music-page">
      <div className="christmas-music-content">
        <header className="christmas-music-header">
          <Link to="/" aria-label="Fellowship Church home">
            <img src={Logo} alt="Fellowship Church" className="christmas-music-logo" />
          </Link>
          <p className="christmas-music-eyebrow">Christmas at Fellowship</p>
          <h1 className="christmas-music-title">
            <img src={Cassette} alt="Behind the Music — December 6–24" width="604" height="386" />
          </h1>
          <p>Listen to the songs from our Christmas series.</p>
        </header>
        <nav className="christmas-music-links" aria-label="Christmas playlists">
          {playlists.map(({ name, href, icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="christmas-music-link">
              {icon}
              <span>{name}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </nav>
        <Link to="/christmas" className="christmas-music-back">Christmas at Fellowship</Link>
      </div>
    </main>
  );
}
