
const CHANNELS = [
  "HUM TV",
  "ARY Digital",
  "Har Pal Geo",
  "Green Entertainment",
  "Express Entertainment"
];

function getStreams(tmdbId, mediaType, season, episode) {
  if (mediaType !== "tv" || !season || !episode) {
    return Promise.resolve([]);
  }

  // Official-channel discovery is being developed separately.
  // Never return guessed or fabricated playback URLs.
  console.log("[PakDrama+] Searching episode:", season, episode);

  return Promise.resolve([]);
}

module.exports = { getStreams };
