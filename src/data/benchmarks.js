// One entry per mini benchmark, newest first. Each becomes a card on /benchmarks.
export const benchmarks = [
  {
    id: 'song-bench',
    title: 'SongBench',
    description: 'Can GPT Astra 6.3 identify famous tunes from their first few seconds? Eleven songs, each from under four seconds of audio.',
    model: 'GPT Astra 6.3',
    capability: 'Audio understanding',
    url: '/benchmarks/song-bench',
    color: '#62f1cc',
    // Bars of the SongBench logo, scaled from its 30 × 30 grid to 38 × 38
    icon: { viewBox: '0 0 38 38', path: 'M3.8 15.2v7.6m7.6-13.9v20.3m7.6-25.3v30.4m7.6-22.8v15.2m7.6-11.4v7.6' },
  },
  {
    id: 'audio-bench',
    title: 'AudioBench',
    description: 'What can GPT Astra 6.3 hear beyond the words? Three short clips: a joke, a coffee ad and a line of narration.',
    model: 'GPT Astra 6.3',
    capability: 'Audio understanding',
    url: '/benchmarks/audio-bench',
    color: '#cefa70',
    // Bars of the AudioBench logo, on its original 38 × 34 grid
    icon: { viewBox: '0 0 38 34', path: 'M3 15v4m6-9v14M15 4v26m6-22v18m6-14v10m6-7v4' },
  },
]
