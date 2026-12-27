// One entry per mini benchmark, newest first. Each becomes a card on /benchmarks.
export const benchmarks = [
  {
    id: 'song-bench',
    title: 'SongBench',
    description: 'Can GPT Astra 6.3 identify famous tunes from their first few seconds? Eleven songs, each from under four seconds of audio.',
    model: 'GPT Astra 6.3',
    capability: 'Audio understanding',
    space: 'DevRel',
    url: '/benchmarks/song-bench',
    color: '#62f1cc',
    // A pair of music notes. The logo's bars look too much like AudioBench's.
    icon: { viewBox: '0 0 38 38', path: 'M14 28.5V9.5l18-4v19M14 28.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0M32 24.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0' },
  },
  {
    id: 'audio-bench',
    title: 'AudioBench',
    description: 'What can GPT Astra 6.3 hear beyond the words? Three short clips: a joke, a coffee ad and a line of narration.',
    model: 'GPT Astra 6.3',
    capability: 'Audio understanding',
    space: 'DevRel',
    url: '/benchmarks/audio-bench',
    color: '#cefa70',
    // Bars of the AudioBench logo, on its original 38 × 34 grid
    icon: { viewBox: '0 0 38 34', path: 'M3 15v4m6-9v14M15 4v26m6-22v18m6-14v10m6-7v4' },
  },
]
