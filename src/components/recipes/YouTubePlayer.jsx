"use client";

function getYouTubeVideoId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let id = null;

    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0];
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      id = url.searchParams.get("v") ||
        url.pathname.match(/^\/(?:embed|shorts)\/([^/?]+)/)?.[1];
    }

    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export default function YouTubePlayer({ url }) {
  const videoId = url ? getYouTubeVideoId(url) : null;
  if (!videoId) return null;

  return (
    <section id="video-tutorial" className="mx-auto mt-12 w-full max-w-[1320px] scroll-mt-24 px-5 sm:px-8">
      <div className="mb-5">
        <p className="eyebrow">Video tutorial</p>
        <h2 className="display-title mt-2 text-2xl text-ink sm:text-3xl">
          Watch how it&apos;s made
        </h2>
        <p className="mt-2 text-sm text-taupe">
          Follow the step-by-step cooking tutorial.
        </p>
      </div>
      <div className="mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-rule bg-black shadow-lg">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title="Recipe cooking tutorial"
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </section>
  );
}
