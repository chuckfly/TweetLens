# TweetLens

[![GitHub release](https://img.shields.io/github/v/release/openAgi2/TweetLens)](https://github.com/openAgi2/TweetLens/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

A Chrome browser extension that uses AI large language models to automatically analyze X (Twitter) tweet content, identifying political leanings, information quality, and potential risks.

[中文说明](./README.md) · [Install Guide](./INSTALL.md) · [Usage Guide](./USAGE.md) · [Docs Index](./docs/README.md)

## 📦 Download & Installation

[**📥 Download from the latest Releases page**](https://github.com/openAgi2/TweetLens/releases)

Detailed installation steps: [INSTALL.md](./INSTALL.md)

## Why this repository is public-ready

- Configuration, cache, and local usage stats stay in the browser and do not rely on a TweetLens backend
- Tweet content is sent only to the third-party model endpoint configured by the user and is not proxied through TweetLens servers
- The public repository keeps user-facing and contributor-facing docs only; internal development process notes stay outside the public repo

## Features

- 🔍 **Auto Analysis**: Automatically analyzes content while browsing tweets
- 🏷️ **Multi-dimensional Tags**: Political spectrum, stance orientation, information quality, rhetorical techniques, risk alerts
- 🎯 **Precise Recognition**: Identifies characteristic content like conspiracy theories, fantasies, and scams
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

## Documentation

- [INSTALL.md](./INSTALL.md) - installation and upgrade steps
- [USAGE.md](./USAGE.md) - product usage and FAQ
- [PRIVACY.md](./PRIVACY.md) - privacy and data handling
- [CONTRIBUTING.md](./CONTRIBUTING.md) - contribution workflow
- [SECURITY.md](./SECURITY.md) - responsible disclosure guidance
- [docs/README.md](./docs/README.md) - docs index and internal archive policy

## Contributing

Issues and pull requests are welcome. Please run `npm run build` before submitting changes, and do not commit API keys, test accounts, private troubleshooting notes, or other internal materials.

## Tech Stack

- TypeScript
- Vite + @crxjs/vite-plugin
- Chrome Extension Manifest V3
- Dexie.js (IndexedDB)

## License

[MIT](./LICENSE)
