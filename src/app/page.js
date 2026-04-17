'use client';

import { useRef, useEffect, useState } from 'react';
import styles from "./page.module.css";
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import 'videojs-markers/dist/videojs.markers.css';
import 'videojs-markers';

// Sample comments data - in real app this would come from an API
const initialComments = [
  { id: 1, text: "Introduction to the API concept", time: 10 },
  { id: 2, text: "Setting up the database connection", time: 45 },
  { id: 3, text: "Creating the first endpoint", time: 120 },
  { id: 4, text: "Error handling explained", time: 200 },
  { id: 5, text: "Testing the API", time: 300 },
];

export default function Home() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [comments, setComments] = useState(initialComments);

  // Format seconds to MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Parse MM:SS to seconds
  const parseTime = (timeStr) => {
    const parts = timeStr.split(':');
    if (parts.length === 2) {
      const mins = parseInt(parts[0], 10) || 0;
      const secs = parseInt(parts[1], 10) || 0;
      return mins * 60 + secs;
    }
    return parseInt(timeStr, 10) || 0;
  };

  // Update markers when comments change
  const updateMarkers = (player, commentsList) => {
    if (player && player.markers) {
      player.markers.removeAll();
      player.markers.add(
        commentsList.map(comment => ({
          time: comment.time,
          text: comment.text,
        }))
      );
    }
  };

  // Handle timestamp change for a specific comment
  const handleTimeChange = (id, newTimeStr) => {
    const newTime = parseTime(newTimeStr);
    setComments(prevComments => {
      const updated = prevComments.map(comment =>
        comment.id === id ? { ...comment, time: newTime } : comment
      );
      // Update markers after state change
      if (playerRef.current) {
        updateMarkers(playerRef.current, updated);
      }
      return updated;
    });
  };

  // Handle clicking on a comment to seek to that time
  const handleCommentClick = (time) => {
    if (playerRef.current) {
      playerRef.current.currentTime(time);
      playerRef.current.play();
    }
  };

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
        console.log('Reached marker:', marker.text);
      },
      markers: comments.map(comment => ({
        time: comment.time,
        text: comment.text,
      })),
    });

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
    if (playerRef.current && playerRef.current.markers) {
      updateMarkers(playerRef.current, comments);
    }
  }, [comments]);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.player_container}>
          <div className={styles.player}>
            <div data-vjs-player>
              <video
                ref={videoRef}
                className="video-js vjs-big-play-centered"
              >
                <source src="http://localhost:3000/videos/api_with_database.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div className={styles.comments}>
            <h3 className={styles.commentsHeader}>Comments & Timestamps</h3>
            <p className={styles.commentsHelp}>
              Edit timestamps (MM:SS) to reposition markers. Click a comment to jump to that time.
            </p>
            <div className={styles.commentsList}>
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className={styles.commentItem}
                >
                  <input
                    type="text"
                    className={styles.timeInput}
                    value={formatTime(comment.time)}
                    onChange={(e) => handleTimeChange(comment.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <span
                    className={styles.commentText}
                    onClick={() => handleCommentClick(comment.time)}
                  >
                    {comment.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
