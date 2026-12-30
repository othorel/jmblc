
import './style.css';

const video = document.querySelector<HTMLVideoElement>(
  '#bengous-video'
);

const soundToggle = document.querySelector<HTMLButtonElement>(
  '#sound-toggle'
);

if (video && soundToggle) {
  video.volume = 1;

  const updateSoundButton = (): void => {
    soundToggle.textContent = video.muted
      ? 'Activer le son'
      : 'Couper le son';

    soundToggle.setAttribute(
      'aria-label',
      soundToggle.textContent
    );

    soundToggle.setAttribute(
      'aria-pressed',
      String(!video.muted)
    );
  };

  const startVideo = async (): Promise<void> => {
    try {
      video.muted = false;
      await video.play();
    } catch {
      video.muted = true;

      try {
        await video.play();
      } catch {
        video.controls = true;
      }
    }

    updateSoundButton();
  };

  soundToggle.addEventListener('click', async () => {
    video.muted = !video.muted;
    updateSoundButton();

    try {
      await video.play();
    } catch {
      video.controls = true;
    }
  });

  video.addEventListener('volumechange', updateSoundButton);

  void startVideo();
}
