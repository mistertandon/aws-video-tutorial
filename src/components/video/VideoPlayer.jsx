'use client';

import { useRef, useEffect, useCallback } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import 'videojs-markers/dist/videojs.markers.css';
import 'videojs-markers';
import { timeStringToSeconds } from '@/lib/utils';
import styles from './VideoPlayer.module.css';

/**
 * VideoPlayer Component
 * Client-side component for video playback with markers
 *
 * @param {Object} props
 * @param {string} props.videoSrc - Video source URL
 * @param {string} props.videoType - Video MIME type
 * @param {Array} props.comments - Array of comments for creating markers
 * @param {React.Ref} props.playerRef - External ref to access player instance
 */
export default function VideoPlayer({
  videoSrc,
  videoType = 'video/mp4',
  comments = [],
  playerRef: externalPlayerRef,
}) {
  const videoRef = useRef(null);
  const internalPlayerRef = useRef(null);

  // Use external ref if provided, otherwise use internal
  const playerRef = externalPlayerRef || internalPlayerRef;

  // Setup tooltip width to match player width
  const setupTooltipWidth = useCallback((playerElement, markerEl) => {
    const tooltipOuter = markerEl.querySelector('.vjs-tip');
    if (tooltipOuter) {
      const playerWidth = playerElement.offsetWidth;
      const markerRect = markerEl.getBoundingClientRect();
      const playerRect = playerElement.getBoundingClientRect();
      const markerOffsetFromLeft = markerRect.left - playerRect.left;

      tooltipOuter.style.width = `${playerWidth}px`;
      tooltipOuter.style.left = `-${markerOffsetFromLeft}px`;
      tooltipOuter.style.marginLeft = '0';
    }
  }, []);

  // Initialize markers with tooltip width setup
  const initializeMarkerTooltips = useCallback((player, commentsList) => {
    setTimeout(() => {
      const playerElement = player.el();
      const markers = playerElement.querySelectorAll('.vjs-marker');

      markers.forEach((markerEl) => {
        const handleMouseEnter = () => setupTooltipWidth(playerElement, markerEl);
        setupTooltipWidth(playerElement, markerEl);
        markerEl.addEventListener('mouseenter', handleMouseEnter);
      });
    }, 100);
  }, [setupTooltipWidth]);

  // Initialize video.js player
  useEffect(() => {
    if (!videoRef.current) return;

    // Initialize player
    const player = videojs(videoRef.current, {
      controls: true,
      preload: 'auto',
      fluid: true,
      responsive: true,
    });

    playerRef.current = player;

    // Initialize markers plugin
    player.markers({
      markerStyle: {
        width: '8px',
        height: '8px',
        'border-radius': '50%',
        'background-color': '#ff5722',
        position: 'absolute',
        top: '-2px',
      },
      markerTip: {
        display: true,
        text: (marker) => marker.text,
      },
      onMarkerClick: (marker) => {
        player.currentTime(marker.time);
      },
      onMarkerReached: (marker) => {
        // Can be used for auto-highlighting current comment
        console.log('Reached marker:', marker.text);
      },
      markers: comments.map((comment) => ({
        time: timeStringToSeconds(comment.time),
        text: comment.text,
      })),
    });

    // Setup tooltip widths
    initializeMarkerTooltips(player, comments);

    // Cleanup on unmount
    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  // Update markers when comments change
  useEffect(() => {
    const player = playerRef.current;
    if (player && player.markers && comments.length > 0) {
      player.markers.removeAll();
      player.markers.add(
        comments.map((comment) => ({
          time: timeStringToSeconds(comment.time),
          text: comment.text,
        }))
      );
      initializeMarkerTooltips(player, comments);
    }
  }, [comments, initializeMarkerTooltips]);

  return (
    <div className={styles.playerWrapper}>
      <div data-vjs-player>
        <video
          ref={videoRef}
          className="video-js vjs-big-play-centered"
        >
          <source src={videoSrc} type={videoType} />
        </video>
      </div>
    </div>
  );
}
