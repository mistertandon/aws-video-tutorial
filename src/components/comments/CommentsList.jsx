'use client';

import styles from './CommentsList.module.css';

/**
 * CommentsList Component
 * Renders a list of video comments with clickable timestamps.
 *
 * @param {Object} props
 * @param {Array} props.comments - Array of { id, text, time } comment objects
 * @param {(timeStr: string) => void} props.onTimestampClick - Fired when a timestamp is clicked
 */
export default function CommentsList({ comments, onTimestampClick }) {
  return (
    <aside className={styles.comments}>
      <h3 className={styles.commentsHeader}>Comments & Timestamps</h3>
      <p className={styles.commentsHelp}>
        Click on a timestamp to jump to that point in the video.
      </p>
      <div className={styles.commentsList}>
        {comments.map((comment, index) => (
          <div key={comment.id} className={styles.commentItem}>
            <div className={styles.commentRow}>
              <span className={styles.commentIndex}>{index + 1}.</span>
              <span
                className={styles.timestamp}
                onClick={() => onTimestampClick(comment.time)}
              >
                {comment.time}
              </span>
            </div>
            <div
              className={styles.commentText}
              dangerouslySetInnerHTML={{ __html: comment.text }}
            />
          </div>
        ))}
      </div>
    </aside>
  );
}
