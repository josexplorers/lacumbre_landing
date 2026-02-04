export default function BackgroundVideo() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute top-0 left-0 w-full h-full object-cover z-10"
    >
      <source src="/video-background/0507-v2_compressed.mp4" type="video/mp4" />
      <source
        src="/video-background/0507-v2_compressed.webm"
        type="video/webm"
      />
      Tu navegador no soporta videos.
    </video>
  );
}
