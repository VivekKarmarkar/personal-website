// One entry per mini benchmark, newest first. Each becomes a card on /benchmarks.
export const benchmarks = [
  {
    id: 'sound-bench',
    title: 'SoundBench',
    description: "Can OpenAI Sound make you feel like you’re at the station? Enjoy the announcements for the Deccan Queen, the Rajdhani Express and, if you’re a New Yorker, the F train.",
    model: 'OpenAI Sound',
    capability: 'Audio generation',
    space: 'DevRel',
    url: '/benchmarks/sound-bench',
    color: '#ffca70',
    icon: { viewBox: '0 0 38 38', path: 'M7 11q0-7 7-7h10q7 0 7 7v12q0 6-6 6H13q-6 0-6-6zM7 16h24M13 22h.1M25 22h.1M13 29l-5 5m17-5 5 5' },
  },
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
