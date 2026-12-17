import { useState } from 'react';
import { video } from '../config/video';

/**
 * The video after the reveal. Never autoplays; plays inline on iPhone.
 * If the file is missing, it removes itself instead of showing a broken player.
 */
export function VideoMemory({ lead }: { lead: string }) {
  const [failed, setFailed] = useState(false);
  if (!video.src || failed) return null;

  return (
    <figure className="video-memory">
      <figcaption className="hand video-memory__lead">{lead}</figcaption>
      <div
        className={`video-memory__frame ${video.width > video.height ? 'is-landscape' : ''}`}
        style={{ aspectRatio: `${video.width} / ${video.height}` }}>
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.poster || undefined}
          onError={() => setFailed(true)}
        >
          <source src={video.src} type={video.type} onError={() => setFailed(true)} />
        </video>
      </div>
    </figure>
  );
}
