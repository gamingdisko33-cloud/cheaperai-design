import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import VolumeHead from "./VolumeHead";
import VideoPlate from "./VideoPlate";
import ImageCarousel from "./ImageCarousel";

// Volume V — Video & image suite.
// Plate 01 — veo 3        (text-to-video, external Gemini MP4, 16:9)
// Plate 02 — seedream 5   (image-to-video, static reference image, 16:9)
// Plate 03 — imagen 2     (text-to-image, Gemini Google CDN carousel, 16:9)
// All three plates share the same 16:9 frame for a clean rhythm.

const TEXT_TO_VIDEO_SRC =
  "https://storage.googleapis.com/gweb-gemini-cdn/gemini/uploads/e8c6d744d952026de51cca2b2c5bcc7d2dd1de16.mp4";

// Imagen 2 — four Gemini Google CDN image renders shown as a carousel.
const IMAGEN_SLIDES = [
  {
    src: "https://lh3.googleusercontent.com/jBXNdnGXMQFlh-pSyYhJuBguWNw28RMvHXwHpRVk4Ts4w7eRhxWr5C6dBfp88RgYUBFUISpQWYsiPxsgjKQrB1FeilX4LAeQ42Cg=e365-pa-nu-w3840",
    caption: "photoreal portrait · soft window light",
  },
  {
    src: "https://lh3.googleusercontent.com/6P2ZexLc_E6jLuscNkQmExP1PGY--MbIatnfgCemdBbpQisROWJysFELKGY5ipqS-h9pIYTwBex5N2FG_3dlYdsgRjoGR8kPwQ6L=e365-pa-nu-w3840",
    caption: "poster · readable text rendered cleanly",
  },
  {
    src: "https://lh3.googleusercontent.com/i1XWv1Q-A8VndUSoQWpRdlVCtskIyosTpOP6rBi3Ue5JHhb3ZiNE2aEzMu9hj75L_R2a67OTfa86ayi9kuhA9dLRQvFKZfCSwkbA=e365-pa-nu-w3840",
    caption: "product mockup · studio lighting",
  },
  {
    src: "https://lh3.googleusercontent.com/yto0RG_eCgcZx-llPzeQKaVNjp4q9k4Sjs_HEM9PBVz8Ga7XtIK5D1aM4wYILPtLMIejsSK9XqxKXy7VEYy-83MSycmmmSk5dkOR=e365-pa-nu-w3840",
    caption: "illustration · brand palette, vector look",
  },
];

export default function VolumeVSeedance() {
  return (
    <section className="py-24 sm:py-28" id="vol-v">
      <div className="container-edit">
        <Reveal>
          <VolumeHead
            numeral="V"
            title="Video &amp; image models"
            aside={<span className="kicker">new · cheaper renders</span>}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="lede mt-10 max-w-[52ch]">
            The same video and image models you already use — Veo, Seedream
            and Imagen — at 40% of what the makers charge directly.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-10 md:gap-8">
          {/* Plate 01 — veo 3 (text to video, 16:9) */}
          <Reveal delay={0}>
            <div>
              <VideoPlate
                src={TEXT_TO_VIDEO_SRC}
                aspect="16/9"
                tone="ink"
                badge="veo 3"
                caption="Plate 01 — veo 3"
              />
              <div className="mt-4 flex items-baseline justify-between border-t border-rule pt-3">
                <h3 className="h-section">Text to video</h3>
                <span className="kicker">16:9 · 9:16 · 1:1</span>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-2 max-w-[40ch]">
                Type a scene, get a movie-quality 1080p clip back. The camera
                moves the way you describe.
              </p>
              <div className="mt-4 flex items-end justify-between border-t-2 border-ink pt-3">
                <div>
                  <p className="kicker mb-1">on cheaperai</p>
                  <p className="serif-display text-[1.9rem] leading-none text-accent font-bold tnum">
                    $0.04
                  </p>
                </div>
                <div className="text-right">
                  <p className="kicker mb-1">normally</p>
                  <p className="font-mono text-[13px] text-ink-3 line-through tnum">
                    $0.10 / sec
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Plate 02 — seedream 5 (image to video, static reference, 16:9) */}
          <Reveal delay={0.06}>
            <div>
              <figure>
                <div
                  className="relative border border-rule-strong bg-ink overflow-hidden"
                  style={{ aspectRatio: "16/9" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/image-to-video.png"
                    alt="seedream 5 reference frame"
                    className="absolute inset-0 h-full w-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.18em] uppercase text-paper bg-ink/80 backdrop-blur-sm px-2 py-1 rounded">
                    seedream 5
                  </span>
                  <span className="absolute left-3 bottom-3 font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper bg-ink/80 backdrop-blur-sm px-2.5 py-1.5 rounded max-w-[80%] leading-tight">
                    reference frame · subject lock preserved
                  </span>
                </div>
                <figcaption className="mt-3 marginalia">
                  Plate 02 — seedream 5
                </figcaption>
              </figure>
              <div className="mt-4 flex items-baseline justify-between border-t border-rule pt-3">
                <h3 className="h-section">Image to video</h3>
                <span className="kicker">any aspect</span>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-2 max-w-[40ch]">
                Feed it a photo, get a video. The person or object stays
                consistent from start to finish.
              </p>
              <div className="mt-4 flex items-end justify-between border-t-2 border-ink pt-3">
                <div>
                  <p className="kicker mb-1">on cheaperai</p>
                  <p className="serif-display text-[1.9rem] leading-none text-accent font-bold tnum">
                    $0.024
                  </p>
                </div>
                <div className="text-right">
                  <p className="kicker mb-1">normally</p>
                  <p className="font-mono text-[13px] text-ink-3 line-through tnum">
                    $0.06 / sec
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Plate 03 — imagen 2 (text to image, Gemini CDN carousel, 16:9) */}
          <Reveal delay={0.12}>
            <div>
              <ImageCarousel
                slides={IMAGEN_SLIDES}
                aspect="16/9"
                badge="imagen 2"
                caption="Plate 03 — imagen 2"
                interval={2800}
              />
              <div className="mt-4 flex items-baseline justify-between border-t border-rule pt-3">
                <h3 className="h-section">Text to image</h3>
                <span className="kicker">2k · any aspect</span>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-2 max-w-[40ch]">
                Photo-real 2K images with readable text in them — great for
                ads, mockups and posters.
              </p>
              <div className="mt-4 flex items-end justify-between border-t-2 border-ink pt-3">
                <div>
                  <p className="kicker mb-1">on cheaperai</p>
                  <p className="serif-display text-[1.9rem] leading-none text-accent font-bold tnum">
                    $0.012
                  </p>
                </div>
                <div className="text-right">
                  <p className="kicker mb-1">normally</p>
                  <p className="font-mono text-[13px] text-ink-3 line-through tnum">
                    $0.03 / image
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

<Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] text-ink-2 max-w-[52ch]">
              Daily video plans end after 24 hours. Use it or lose it —
              nothing renews on its own.
            </p>
            <a href="#signup" className="btn">
              get cheap video
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
