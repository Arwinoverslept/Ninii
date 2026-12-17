/**
 * The video shown after the final reveal ("Find out").
 *
 * Put the file in  public/videos/  and set `src` to match.
 * MP4 (H.264) plays everywhere, including iPhone Safari. It never
 * autoplays: she presses play. Leave `src` empty ('') to hide it.
 *
 * width/height: the video's real size, so the frame has the right shape.
 * poster: optional still image shown before play (e.g. a frame of the video).
 * Default size below is a landscape (sideways) phone video.
 */
export const video = {
  src: '/videos/IMG_1338.mp4',
  type: 'video/mp4',
  width: 1920,
  height: 1080,
  poster: '',
};
