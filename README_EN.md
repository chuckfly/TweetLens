# TweetLens

[![GitHub release](https://img.shields.io/github/v/release/openAgi2/TweetLens)](https://github.com/openAgi2/TweetLens/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

A Chrome browser extension that uses AI large language models to automatically analyze X (Twitter) tweet content, identifying political leanings, information quality, and potential risks.

## 📦 Download & Installation

[**📥 Download Latest Version (v0.3.0)**](https://github.com/openAgi2/TweetLens/releases/latest/download/TweetLens-v0.3.0.zip)

Detailed installation steps: [INSTALL.md](./INSTALL.md)

## Features

- 🔍 **Auto Analysis**: Automatically analyzes content while browsing tweets
- 🏷️ **Multi-dimensional Tags**: Political spectrum, stance orientation, information quality, rhetorical techniques, risk alerts
- 🎯 **Precise Recognition**: Identifies characteristic content like conspiracy theories, propaganda styles, and scams
- 💾 **Local Cache**: Analysis results cached for 12 hours to prevent memory/disk overflow
- 🔄 **Auto Retry**: Automatically retries after 5 seconds on failure (up to 3 attempts)
- 🚀 **Performance Optimization**: Loads sequentially from top to bottom with progressive delays to distribute traffic
- ⚙️ **Auto Save**: Settings saved instantly with real-time Toast feedback

## Installation

### Development Mode

```bash
# Clone repository
git clone https://github.com/openAgi2/TweetLens.git
cd TweetLens

# Install dependencies
npm install

# Development mode (hot reload)
npm run dev

# Build production version
npm run build
```

### Load Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked extension"
4. Select the `dist` directory

## Configuration

1. Click extension icon → Settings
2. Fill in API configuration:
   - **Base URL**: `https://generativelanguage.googleapis.com/v1beta` (default)
   - **API Key**: Your Gemini API Key
   - **Model**: Select model (Gemini 2.5 Flash recommended)
3. Click "Test Connection" to verify configuration
4. Save settings

## Tech Stack

- TypeScript
- Vite + @crxjs/vite-plugin
- Chrome Extension Manifest V3
- Dexie.js (IndexedDB)

## License

MIT
