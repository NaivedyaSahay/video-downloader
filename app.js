const downloadBtn = document.getElementById('downloadBtn');
const urlInput = document.getElementById('url');
const statusDiv = document.getElementById('status');

downloadBtn.addEventListener('click', async () => {
  const url = urlInput.value.trim();
  if (!url) {
    statusDiv.textContent = 'Please enter a valid URL.';
    return;
  }
  statusDiv.textContent = 'Downloading...';
  try {
    const res = await fetch('http://localhost:3000/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    if (!res.ok) throw new Error();
    const blob = await res.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'video.mp4';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    statusDiv.textContent = 'Download ready!';
  } catch {
    statusDiv.textContent = 'Error downloading video.';
  }
});
