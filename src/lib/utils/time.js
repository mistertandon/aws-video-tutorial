/**
 * Time utility functions for video timestamp handling
 */

/**
 * Convert HH:MM:SS string to seconds
 * @param {string} timeStr - Time string in HH:MM:SS or MM:SS format
 * @returns {number} - Time in seconds
 */
export function timeStringToSeconds(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return 0;

  const parts = timeStr.split(':');

  if (parts.length === 3) {
    const hours = parseInt(parts[0], 10) || 0;
    const mins = parseInt(parts[1], 10) || 0;
    const secs = parseInt(parts[2], 10) || 0;
    return hours * 3600 + mins * 60 + secs;
  } else if (parts.length === 2) {
    const mins = parseInt(parts[0], 10) || 0;
    const secs = parseInt(parts[1], 10) || 0;
    return mins * 60 + secs;
  }

  return parseInt(timeStr, 10) || 0;
}

/**
 * Convert seconds to HH:MM:SS string
 * @param {number} seconds - Time in seconds
 * @returns {string} - Formatted time string
 */
export function secondsToTimeString(seconds) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format time for display (removes leading zeros for hours if 0)
 * @param {string} timeStr - Time string in HH:MM:SS format
 * @returns {string} - Formatted display string
 */
export function formatTimeForDisplay(timeStr) {
  if (!timeStr) return '00:00:00';

  const parts = timeStr.split(':');
  if (parts.length === 3 && parts[0] === '00') {
    return `${parts[1]}:${parts[2]}`;
  }
  return timeStr;
}
