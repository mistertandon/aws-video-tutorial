'use client';

import { useRef, useEffect, useState } from 'react';
import styles from "./page.module.css";
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import 'videojs-markers/dist/videojs.markers.css';
import 'videojs-markers';
import { marked } from 'marked';

// Sample comments data - in real app this would come from an API
// API provides time as string in 'HH:MM:SS' format
// Text supports markdown formatting
const initialComments = [
  { id: 1, text: "**Introduction** to the API concept\n- What is an API?\n- Why use APIs?", time: "00:00:30" },
  { id: 2, text: "Setting up the *database connection*\nUsing `mongoose.connect()`", time: "00:02:05" },
  { id: 3, text: "Creating the first endpoint\n```js\napp.get('/api/data')\n```", time: "00:07:30" },
];

export default function Home() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [comments, setComments] = useState(initialComments);

  // Configure marked options
  useEffect(() => {
    marked.setOptions({
      breaks: true,
      gfm: true,
    });
  }, []);

  // Parse markdown to HTML
  const parseMarkdown = (markdown) => {
    return marked.parse(markdown);
  };

  // Convert HH:MM:SS string to seconds (for video.js API)
  const timeStringToSeconds = (timeStr) => {
    const parts = timeStr.split(':');
    if (parts.length === 3) {
      const hours = parseInt(parts[0], 10) || 0;
      const mins = parseInt(parts[1], 10) || 0;
      const secs = parseInt(parts[2], 10) || 0;
      return hours * 3600 + mins * 60 + secs;
    } else if (parts.length === 2) {
      // Fallback for MM:SS format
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
          time: timeStringToSeconds(comment.time),
          text: comment.text,
        }))
      );

      // Inject parsed markdown HTML into tooltips and set width to match player
      setTimeout(() => {
        const playerElement = player.el();
        const playerWidth = playerElement.offsetWidth;
        const markers = playerElement.querySelectorAll('.vjs-marker');

        markers.forEach((markerEl, index) => {
          const tooltipOuter = markerEl.querySelector('.vjs-tip');
          const tooltipInner = markerEl.querySelector('.vjs-tip-inner');

          if (tooltipOuter) {
            // Calculate marker position from left edge of player
            const markerRect = markerEl.getBoundingClientRect();
            const playerRect = playerElement.getBoundingClientRect();
            const markerOffsetFromLeft = markerRect.left - playerRect.left;

            // Set tooltip width to player width and position from left edge
            tooltipOuter.style.width = `${playerWidth}px`;
            tooltipOuter.style.left = `-${markerOffsetFromLeft}px`;
            tooltipOuter.style.marginLeft = '0';
          }

          if (tooltipInner && commentsList[index]) {
            const htmlContent = parseMarkdown(commentsList[index].text);
            tooltipInner.innerHTML = htmlContent;
          }
        });
      }, 100);
    }
  };

  // Handle timestamp change for a specific comment
  const handleTimeChange = (id, newTimeStr) => {
    // Keep time as string in HH:MM:SS format
    setComments(prevComments => {
      const updated = prevComments.map(comment =>
        comment.id === id ? { ...comment, time: newTimeStr } : comment
      );
      // Update markers after state change
      if (playerRef.current) {
        updateMarkers(playerRef.current, updated);
      }
      return updated;
    });
  };

  // Handle clicking on a comment to seek to that time
  const handleCommentClick = (timeStr) => {
    if (playerRef.current) {
      playerRef.current.currentTime(timeStringToSeconds(timeStr));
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
        time: timeStringToSeconds(comment.time),
        text: comment.text,
      })),
    });

    // Inject parsed markdown HTML into tooltips and set width to match player
    setTimeout(() => {
      const playerElement = player.el();
      const playerWidth = playerElement.offsetWidth;
      const markers = playerElement.querySelectorAll('.vjs-marker');
      console.log('playerWidth:', playerWidth);
      markers.forEach((markerEl, index) => {
        const tooltipOuter = markerEl.querySelector('.vjs-tip');
        const tooltipInner = markerEl.querySelector('.vjs-tip-inner');

        if (tooltipOuter) {
          // Calculate marker position from left edge of player
          const markerRect = markerEl.getBoundingClientRect();
          const playerRect = playerElement.getBoundingClientRect();
          const markerOffsetFromLeft = markerRect.left - playerRect.left;

          // Set tooltip width to player width and position from left edge
          tooltipOuter.style.width = `${playerWidth}px`;
          tooltipOuter.style.left = `-${markerOffsetFromLeft}px`;
          tooltipOuter.style.marginLeft = '0';
        }

        if (tooltipInner && comments[index]) {
          const htmlContent = parseMarkdown(comments[index].text);
          tooltipInner.innerHTML = htmlContent;
        }
      });
    }, 100);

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
              Edit timestamps (HH:MM:SS) to reposition markers. Click a comment to jump to that time.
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
                    value={comment.time}
                    onChange={(e) => handleTimeChange(comment.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div
                    className={styles.commentText}
                    onClick={() => handleCommentClick(comment.time)}
                    dangerouslySetInnerHTML={{ __html: parseMarkdown(comment.text) }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
