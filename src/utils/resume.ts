export function downloadResume(resumeUrl: string, fileName: string) {
  const isHttp = resumeUrl.startsWith('http');
  if (isHttp) {
    // Remote PDF: fetch as blob so the download works without navigating away.
    fetch(resumeUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Fetch failed');
        return res.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        triggerDownload(url, fileName);
        URL.revokeObjectURL(url);
      })
      .catch(() => window.open(resumeUrl, '_blank', 'noopener'));
  } else {
    triggerDownload(resumeUrl, fileName);
  }
}

function triggerDownload(href: string, fileName: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
