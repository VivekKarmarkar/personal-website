import { Link } from 'react-router-dom'
import BenchLayout from '../../components/BenchLayout'
import BenchTitle from '../../components/BenchTitle'

// Take 20 of "ANDAR", on the Physics Animated channel
const episode = 'YHwL4LN9t-Q'

export default function NetflixBench() {
  return (
    <BenchLayout>
      <main className="mx-auto max-w-[760px] px-4 pb-16 pt-20 antialiased sm:px-7 sm:pt-24">
        <Link to="/benchmarks" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm text-dark-muted hover:text-dark-text sm:mb-6">
          <span aria-hidden="true">←</span> Back to Benchmarks
        </Link>
        <BenchTitle id="netflix-bench" />

        {/* Never taller than the screen, so the whole video shows on a phone held sideways. */}
        <div className="relative mx-auto mt-5 aspect-video w-full max-w-[calc(82dvh*16/9)] overflow-hidden rounded-xl border border-neutral-800 bg-black">
          <iframe
            className="absolute inset-0 size-full border-0"
            src={`https://www.youtube.com/embed/${episode}`}
            title="ANDAR, Take 20: the episode GPT Astra 6.3 made"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        {/* Vivek's write-up, condensed from his dictation */}
        <div className="mt-6 space-y-4 text-[17px] leading-[1.7] text-pretty">
          <p>
            OpenAI just announced that GPT Astra 6.3 has “audio understanding” and “video understanding”. But what do those even mean? Here is a test I use to make sense of the terms: if it actually understands a video, it should be able to extrapolate it.
          </p>
          <p>
            I had messed around a lot with Sora, which no longer exists. For one of my videos, the prompt told it in so many ways to make a Netflix-style Hindi thriller. So, can GPT Astra 6.3 watch that clip and make the rest of the episode?
          </p>
          <figure className="py-2">
            <video
              className="mx-auto aspect-[704/1280] w-full max-w-[min(260px,calc(82dvh*704/1280))] rounded-xl border border-neutral-800 bg-black"
              src="/netflix-bench/sora-clip.mp4" poster="/netflix-bench/sora-clip.jpg"
              controls playsInline preload="none" aria-label="The original Sora clip"
            />
            <figcaption className="mt-2 text-center text-sm text-dark-muted">What it was given: my Sora clip, under ten seconds long</figcaption>
          </figure>
          <p>
            <strong className="font-semibold">It needs audio understanding.</strong> The two characters’ voices are critical to the story, and the suspenseful music gives it its feel. You can’t really build an algorithm for those voices from so little information. The easiest way is the ElevenLabs MCP, and to prompt it for voices and music that match, GPT Astra 6.3 has to understand what it heard.
          </p>
          <p>
            <strong className="font-semibold">It needs video understanding.</strong> The story comes from how the audio, the visuals and the narrative tie together. It has to extract the transcript and the plot, extend that narrative, and then make more video that fits.
          </p>
          <p>
            <strong className="font-semibold">And it needs coding.</strong> There are many demos of simulating worlds. But can you simulate photorealistic humans in a world, from very little data, with code and minimal or no use of generative video models?
          </p>
          <p>
            It did not one-shot it. Simulating humans is still a bottleneck, and there is a long way to go. Still, after about 20 iterations, with me stepping in, I think we did really well. The video at the top is Take 20.
          </p>
          <p>
            What did I do when I stepped in, and will any of it matter for the next model?{' '}
            <Link to="/writing/will-it-become-obsolete" className="font-medium text-accent underline-offset-4 hover:underline">Read the essay →</Link>
          </p>
        </div>
      </main>
    </BenchLayout>
  )
}
