# 🎵 Music Player Web Application

[![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react&logoColor=white)](https://reactjs.org/)  
[![Vite](https://img.shields.io/badge/Vite-5.0.0-brightgreen?logo=vite&logoColor=white)](https://vitejs.dev/)  
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3.3-blue?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)  

---

## 📖 Project Overview
A modern, responsive **music player web application** built with **React** and **Vite**, providing a sleek interface for playing audio tracks with multiple controls and features.

---

## ⚡ Key Features

### Audio Playback
- Play, pause, skip tracks
- Volume control with mute option

### Playlist Management
- View and select from a list of songs
- Display song title, artist, and album art

### Visual Feedback
- Album art display with gradient backgrounds
- Progress bar showing current playback position

### Playback Controls
- Play/pause, previous/next track
- Shuffle and repeat modes

### Responsive Design
- Works on different screen sizes
- Mobile-friendly interface

---

## 🛠️ Technical Stack

**Frontend Framework:**
- React (v18+), using Vite as the build tool

**Styling:**
- Tailwind CSS for utility-first styling

**Icons:**
- Lucide React

**State Management:**
- React hooks (`useState`, `useEffect`, `useRef`)

**Audio Playback:**
- HTML5 Audio API
- Custom audio controls integrated with React state

---

## 📂 Project Structure

MusicPlayer/
├── src/
│ ├── components/
│ │ └── MusicPlayer.jsx # Main music player component with logic
│ ├── styles/
│ │ └── global.css # Global CSS styles
├── index.html # Main HTML entry point
├── vite.config.js # Vite configuration
└── package.json # Project dependencies and scripts

---

## 🎵 How It Works

- Loads with a default playlist of songs
- Each song contains:
  - Title and artist
  - Album art
  - Audio file URL
  - Gradient color scheme
- Player provides:
  - Play/pause functionality
  - Track navigation (previous/next)
  - Volume control with mute
  - Progress bar with seek
  - Playlist selection for tracks

