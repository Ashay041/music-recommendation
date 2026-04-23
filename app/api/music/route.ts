import { NextRequest, NextResponse } from "next/server";
import type { DeezerTrack } from "@/lib/types";
import { nextDemoScene } from "@/lib/demo-scenes";

interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  previewUrl?: string;
  trackViewUrl?: string;
  trackTimeMillis?: number;
  artworkUrl100?: string;
  artworkUrl60?: string;
}

interface ItunesResponse {
  resultCount: number;
  results: ItunesTrack[];
}

function toTrack(t: ItunesTrack, i: number): DeezerTrack {
  return {
    id: t.trackId ?? i,
    title: t.trackName ?? "Unknown",
    preview: t.previewUrl ?? "",
    link: t.trackViewUrl ?? "https://music.apple.com",
    duration: t.trackTimeMillis ? Math.round(t.trackTimeMillis / 1000) : 30,
    artist: { name: t.artistName ?? "Unknown" },
    album: {
      cover_medium: t.artworkUrl100,
      cover_small: t.artworkUrl60,
    },
  };
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json({ error: "Missing query param ?q=" }, { status: 400 });
  }

  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=5`;
    const res = await fetch(url, { next: { revalidate: 300 } });

    if (!res.ok) throw new Error(`iTunes responded ${res.status}`);

    const data = (await res.json()) as ItunesResponse;

    // Only return tracks that have a preview URL (30s clip)
    const tracks: DeezerTrack[] = data.results
      .filter((t) => t.previewUrl)
      .slice(0, 3)
      .map(toTrack);

    if (tracks.length === 0) {
      // Nothing with previews — fall back to demo tracks
      const { tracks: demoTracks } = nextDemoScene();
      return NextResponse.json(demoTracks);
    }

    return NextResponse.json(tracks);
  } catch (err) {
    console.error("[/api/music] iTunes error:", err);
    const { tracks: demoTracks } = nextDemoScene();
    return NextResponse.json(demoTracks);
  }
}
