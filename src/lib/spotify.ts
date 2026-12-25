export interface SpotifyTrack {
  id?: string; // Track ID to detect song changes
  name: string;
  artist: string;
  album: string;
  albumArt: string;
  url: string;
  isPlaying: boolean;
  progressMs?: number;
  durationMs?: number;
  releaseDate?: string;
}

export interface SpotifyStats {
  topArtists: Array<{ name: string }>;
  recentTracks: SpotifyTrack[];
}

/** Keeps the newest play of each song, given tracks ordered newest first. */
export function uniqueTracks(tracks: SpotifyTrack[]): SpotifyTrack[] {
  const seen = new Set<string>();
  return tracks.filter((track) => {
    // Not the ID: single and album releases of one song have different IDs
    const key = `${track.name}\n${track.artist}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

