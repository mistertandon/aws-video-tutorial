import { fetchCommentsByVideoId, fetchVideoMetadata } from '@/lib/api';
import VideoExperience from '@/components/video-experience/VideoExperience';
import styles from './page.module.css';

const VIDEO_ID = 'api_with_database';

export default async function Home() {
  const [initialComments, videoMetadata] = await Promise.all([
    fetchCommentsByVideoId(VIDEO_ID),
    fetchVideoMetadata(VIDEO_ID),
  ]);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <VideoExperience
          videoSrc={videoMetadata.src}
          videoType={videoMetadata.type}
          initialComments={initialComments}
        />
      </main>
    </div>
  );
}
