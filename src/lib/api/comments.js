/**
 * API functions for fetching video comments
 * In production, these would make actual API calls to your backend
 */

/**
 * Simulated API response - In production, replace with actual API call
 * @param {string} videoId - The video ID to fetch comments for
 * @returns {Promise<Array>} - Array of comments
 */
export async function fetchCommentsByVideoId(videoId) {
  // Simulate network delay for realistic behavior
  await new Promise((resolve) => setTimeout(resolve, 100));

  // In production, this would be:
  // const response = await fetch(`${process.env.API_BASE_URL}/videos/${videoId}/comments`);
  // return response.json();

  // Mock data - simulating API response
  const commentsData = {
    'api_with_database': [
      {
        id: 1,
        text: "<strong>Introduction</strong> to the API concept<ul><li>What is an API?</li><li>Why use APIs?</li></ul>",
        time: "00:00:30"
      },
      {
        id: 2,
        text: "Setting up the <em>database connection</em><br>Using <code>mongoose.connect()</code>",
        time: "00:02:05"
      },
      {
        id: 3,
        text: "Creating the first endpoint<pre><code>app.get('/api/data')</code></pre>",
        time: "00:07:30"
      },
    ],
  };

  return commentsData[videoId] || [];
}

/**
 * Fetch video metadata
 * @param {string} videoId - The video ID
 * @returns {Promise<Object>} - Video metadata
 */
export async function fetchVideoMetadata(videoId) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 50));

  // Mock data - In production, fetch from your API
  const videosData = {
    'api_with_database': {
      id: 'api_with_database',
      title: 'API with Database Tutorial',
      src: 'http://localhost:3000/videos/api_with_database.mp4',
      type: 'video/mp4',
      duration: '00:15:30',
    },
  };

  return videosData[videoId] || null;
}

/**
 * Save/update a comment (for future use)
 * @param {string} videoId - The video ID
 * @param {Object} comment - Comment data
 * @returns {Promise<Object>} - Updated comment
 */
export async function saveComment(videoId, comment) {
  // In production:
  // const response = await fetch(`${process.env.API_BASE_URL}/videos/${videoId}/comments`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(comment),
  // });
  // return response.json();

  return { ...comment, id: comment.id || Date.now() };
}
