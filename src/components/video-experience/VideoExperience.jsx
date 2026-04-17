'use client';

import { useRef, useState, useCallback } from 'react';
import VideoPlayer from '@/components/video/VideoPlayer';
import CommentsList from '@/components/comments/CommentsList';
import { timeStringToSeconds } from '@/lib/utils';
import styles from './VideoExperience.module.css';

/**
 * VideoExperience Component
 * Client-side orchestrator that owns the shared player ref and comment state,
 * wiring the CommentsList's timestamp clicks to the VideoPlayer.
 *
 * @param {Object} props
 * @param {string} props.videoSrc
 * @param {string} props.videoType
 * @param {Array} props.initialComments - Comments fetched server-side
 */
export default function VideoExperience({
  videoSrc,
  videoType = 'video/mp4',
  initialComments = [],
}) {
  const playerRef = useRef(null);
  const [comments] = useState(initialComments);

  const handleTimestampClick = useCallback((timeStr) => {
    const player = playerRef.current;
    if (!player) return;
    player.currentTime(timeStringToSeconds(timeStr));
    player.play();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.playerPane}>
        <VideoPlayer
          videoSrc={videoSrc}
          videoType={videoType}
          comments={comments}
          playerRef={playerRef}
        />
      </div>
      <div className={styles.commentsPane}>
        <CommentsList
          comments={comments}
          onTimestampClick={handleTimestampClick}
        />
      </div>
    </section>
  );
}
