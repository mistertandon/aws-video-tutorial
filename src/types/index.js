/**
 * Type definitions for the video application
 * Using JSDoc for type hints in JavaScript
 */

/**
 * @typedef {Object} Comment
 * @property {number} id - Unique identifier for the comment
 * @property {string} text - HTML content of the comment
 * @property {string} time - Timestamp in HH:MM:SS format
 */

/**
 * @typedef {Object} VideoMetadata
 * @property {string} id - Unique identifier for the video
 * @property {string} title - Video title
 * @property {string} src - Video source URL
 * @property {string} type - Video MIME type
 * @property {string} duration - Video duration in HH:MM:SS format
 */

/**
 * @typedef {Object} Marker
 * @property {number} time - Marker time in seconds
 * @property {string} text - Marker text/HTML content
 */

/**
 * @typedef {Object} VideoPlayerProps
 * @property {string} videoSrc - Video source URL
 * @property {string} videoType - Video MIME type
 * @property {Comment[]} comments - Array of comments for markers
 * @property {function} onTimeUpdate - Callback for time updates
 */

/**
 * @typedef {Object} CommentsListProps
 * @property {Comment[]} comments - Array of comments to display
 * @property {function} onTimestampClick - Callback when timestamp is clicked
 */

export {};
