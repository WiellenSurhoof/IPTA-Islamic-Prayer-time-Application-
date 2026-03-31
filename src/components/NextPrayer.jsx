import { formatCountdown } from "../utils/prayerTime";
import { motion } from "framer-motion";

const MotionSection = motion.section;

export default function NextPrayer({ nextInfo, clock, countdownMs, locationLine }) {
  if (!nextInfo) {
    return (
      // Placeholder jika jadwal belum ada (belum pilih provinsi/kabkota/bulan)
      <MotionSection
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card-surface glow-edge relative overflow-hidden rounded-2xl p-6 shadow-card"
      >
        <p className="text-sm text-(--text-muted)">
          Pilih provinsi, kabupaten/kota, dan pastikan jadwal untuk bulan ini sudah dimuat untuk melihat
          shalat berikutnya.
        </p>
      </MotionSection>
    );
  }

  return (
    // Menampilkan shalat berikutnya + jam sekarang + countdown
    <MotionSection
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -3, scale: 1.005 }}
      className="card-surface glow-edge relative overflow-hidden rounded-2xl p-6 shadow-card"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-(--highlight)/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-(--accent)/15 blur-3xl" />

      <p className="text-xs font-medium uppercase tracking-wider text-(--highlight)">
        Shalat berikutnya
      </p>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <span className="text-4xl font-semibold tracking-tight text-(--text)">{nextInfo.label}</span>
        <span className="mb-1 rounded-lg bg-(--highlight)/20 px-2 py-0.5 text-sm font-medium tabular-nums text-var(--highlight)">
          {nextInfo.target.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
      {locationLine ? (
        <p className="mt-2 text-xs text-(--text-muted)">{locationLine}</p>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-(--text-muted)">Jam sekarang</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-(--text)">{clock}</p>
        </div>
        <div>
          <p className="text-xs text-(--text-muted)">Hitung mundur</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-(--highlight)">
            {formatCountdown(countdownMs)}
          </p>
        </div>
      </div>
    </MotionSection>
  );
}
