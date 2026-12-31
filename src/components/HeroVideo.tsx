"use client";

import CornerBrackets from "@/components/CornerBrackets";

type HeroVideoProps = {
  src?: string;
  poster?: string;
};

export default function HeroVideo({
  src = "/hero-video.mp4",
  poster = "/hero-poster.jpg",
}: HeroVideoProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] max-sm:min-h-0 max-sm:pt-28 max-sm:pb-8 flex-col justify-center overflow-hidden px-4 pt-[92px] pb-6 sm:px-8 sm:pt-[96px] sm:pb-8">
      <div className="relative mx-auto w-full max-w-[740px]">
        {/* Four thin red decorative corner brackets */}
        <CornerBrackets />

        {/* 16:9 Rounded Hero Video Container */}
        <div className="relative aspect-video w-full overflow-hidden rounded-[28px] sm:rounded-[32px] bg-black shadow-[0_32px_90px_-36px_rgba(20,19,18,0.28)] ring-1 ring-black/5 dark:shadow-[0_40px_120px_-40px_rgba(210,52,52,0.55)] dark:ring-white/10">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="The Unfair Advantage, a film by Nexlevr founder Janeesh P"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.45))]"
          />
        </div>
      </div>
    </section>
  );
}
