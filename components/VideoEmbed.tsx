import { video } from "@/content/site";
import { PlayIcon } from "./icons";

/**
 * Renders the intro video once `video.url` is set in content/site.ts.
 * Until then it shows a deliberate, finished-looking placeholder rather than
 * an empty gap — nothing here reads as broken to a visiting recruiter.
 *
 * YouTube is embedded via youtube-nocookie and lazy-loaded so an unwatched
 * video costs nothing on page load.
 */
export function VideoEmbed() {
  if (!video.url) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-surface text-center">
        <div className="grid h-11 w-11 place-items-center rounded-full border border-border-strong text-subtle">
          <PlayIcon size={16} className="ml-0.5" />
        </div>
        <div className="px-6">
          <p className="text-sm font-medium text-muted">{video.title}</p>
          <p className="mt-1 text-xs text-subtle">Coming shortly.</p>
        </div>
      </div>
    );
  }

  const src = toEmbedUrl(video.url);

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface">
      <iframe
        src={src}
        title={video.title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}

function toEmbedUrl(url: string): string {
  try {
    const u = new URL(url);

    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube-nocookie.com/embed${u.pathname}`;
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (u.hostname.includes("loom.com")) {
      return url.replace("/share/", "/embed/");
    }
  } catch {
    // Fall through and use the value as given.
  }
  return url;
}
