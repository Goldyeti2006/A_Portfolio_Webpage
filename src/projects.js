export const repoUrl = 'https://github.com/Goldyeti2006/';

export const projects = [
  {
    title: 'Diomede Viewer', repo: 'diomede-viewer', tag: 'DICOM imaging in the browser',
    color: '#3d5267', cover: '/Docom.webp', image: '/diomede.png', alt: 'The Diomede medical scan viewer',
    demo: 'https://diomede-viewer.vercel.app/',
    pitch: 'A GSoC 2026 proof of concept extending the dicom-album project. I worked on the path from ingesting a scan to viewing it in an authenticated browser session.',
    details: ['Reuses the upstream DICOM file loader and metadata extraction functions.', 'Adds a Cornerstone.js viewer with radiology tools, plus Google sign-in and email verification.'],
    stack: 'React · Cornerstone.js · Python · DICOM',
  },
  {
    title: 'Novelo-dremon', repo: 'novelo-dremon', tag: 'A workspace for serialized fiction',
    cover: '/novelo.webp', color: '#5e403d', alt: 'Ink illustration of a fictional world unfolding from a notebook',
    pitch: 'An author needs the whole story in view. A reader on chapter three needs just enough context to remember a name. This publishing project gives each of them a different view of the same fictional world.',
    details: ['The Markdown workspace stores drafts locally and syncs them when a connection returns.', 'Character, location, and item records link to chapters so readers can look up lore with spoiler controls.'],
    stack: 'TypeScript · Dexie.js · Supabase · PostgreSQL',
  },
  {
    title: 'College Bus Live Tracking', repo: 'Bus_tracker', tag: 'A backend for live trips',
    cover: '/college-bus.webp', color: '#434e47', alt: 'Illustrated campus bus following a route across a street map',
    pitch: 'A location can be accurate when it arrives and misleading five minutes later. This backend records when a driver reports a position so students can tell how fresh the last update is.',
    details: ['Broadcasts location and trip changes through Socket.IO and classifies updates as live, aging, or stale.', 'Separates student, driver, and administrator permissions and enforces one active trip per driver.'],
    stack: 'JavaScript · Socket.IO · JWT · bcrypt',
  },
  {
    title: 'Twiny', repo: 'Twiny', tag: 'Mobile and embedded security lab',
    cover: '/Esp32.webp', color: '#494667', alt: 'ESP32 hardware project preview',
    pitch: 'Twiny pairs a Flutter interface with an ESP32 for a wireless security lab. The project brought mobile interface design and physical hardware into the same debugging session.',
    details: ['Connects the phone and board over Bluetooth Low Energy.', 'Uses a controlled lab setup to study wireless trust and the importance of encrypted connections.'],
    stack: 'Flutter · Dart · BLE · ESP32',
  },
  {
    title: 'Diabetrack', repo: 'Diabetrack', tag: 'An offline-first caregiver logbook',
    cover: '/diabetrack.webp', color: '#55443c', alt: 'Ink illustration of a glucose meter and bedside logbook',
    pitch: 'A manual-entry logbook for caregivers of children with type 1 diabetes. At two in the morning, a large tap target and a locally saved entry matter more than a dense dashboard.',
    details: ['Writes entries to a local Hive database so logging works offline.', 'Syncs with Firebase when connected and uses high contrast and large controls for quick entry.'],
    stack: 'Flutter · Dart · Hive · Firebase',
  },
  {
    title: 'Feather Browser', repo: 'Feather', tag: 'A Rust browser in development',
    cover: '/Feather.webp', color: '#634536', video: '/feather.mp4',
    pitch: 'Feather explores a systems question I kept running into as a browser user. How much state should a tab keep when I’m no longer looking at it?',
    details: ['Wraps a platform webview in a native Rust window with address navigation and history controls.', 'Tab hibernation is a development goal. The demo shows the browser in progress.'],
    stack: 'Rust · wry · winit · WebView2',
  },
];
