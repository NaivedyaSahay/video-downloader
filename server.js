import express from 'express';
import cors from 'cors';
import path from 'path';
import ytdlp from 'yt-dlp-exec';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/download', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  try {
    const output = path.resolve('temp/video.mp4');
    await ytdlp(url, { output, format: 'mp4' });
    res.download(output, 'video.mp4', err => {
      if (err) res.sendStatus(500);
    });
  } catch {
    res.status(500).json({ error: 'Download failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
