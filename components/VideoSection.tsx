export default function VideoSection() {
  return (
    <section className="bg-bush py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Watch</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Painted Dog Conservation</h2>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-[0_30px_80px_rgba(0,0,0,.28)]">
          <div className="relative aspect-video">
            <iframe
              src="https://www.youtube.com/embed/TPqilPTfoHg"
              title="Painted Dog Conservation video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
