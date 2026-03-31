export default function Header({ theme, onToggleTheme }) {
  return (
    // Header berisi judul aplikasi dan tombol toggle mode (light/dark)
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="animate-fade-in">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-(--highlight)">
          Jadwal Shalat Indonesia
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-(--text) sm:text-4xl">
          Dashboard Shalat
        </h1>
        <p className="mt-2 max-w-xl text-sm text-(--text-muted)">
          Jadwal harian & bulanan berdasarkan lokasi  
        </p>
      </div>
      <button
        type="button"
        onClick={onToggleTheme}
        className="btn-theme self-start rounded-xl px-4 py-2.5 text-sm font-medium transition hover:brightness-110"
        aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      >
        {theme === "dark" ? "Mode terang" : "Mode gelap"}
      </button>
    </header>
  );
}
