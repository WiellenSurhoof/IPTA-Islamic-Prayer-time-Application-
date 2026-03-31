import { PRAYER_ORDER, atTimeOnDay } from "../utils/prayerTime";
import { motion } from "framer-motion";

const MotionSection = motion.section;
const MotionLi = motion.li;

export default function TodaySchedule({ row, nextKey, tahun, bulanApi }) {
  if (!row) {
    return (
      // Menampilkan pesan jika tidak ada data jadwal hari ini
      <MotionSection
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card-surface rounded-2xl p-5 shadow-card"
      >
        <h2 className="text-sm font-semibold text-(--text)">Hari ini</h2>
        <p className="mt-3 text-sm text-(--text-muted)">
          Tidak ada baris jadwal untuk hari ini pada bulan yang dipilih. Pilih bulan yang berisi tanggal hari ini,
          atau tunggu data selesai dimuat.
        </p>
      </MotionSection>
    );
  }

  const now = new Date();

  return (
    // Menampilkan daftar 5 shalat fardu pada hari ini (highlight shalat berikutnya)
    <MotionSection
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
      whileHover={{ y: -2 }}
      className="card-surface rounded-2xl p-5 shadow-card"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-(--text)">Jadwal hari ini</h2>
        <p className="text-xs text-(--text-muted)">
          {row.hari}, {row.tanggal_lengkap}
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {PRAYER_ORDER.map(({ key, label }) => {
          const time = row[key];
          const isNext = key === nextKey;
          const tDate = atTimeOnDay(tahun, bulanApi, row.tanggal, time);
          const isPast = tDate < now && !isNext;

          return (
            <MotionLi
              key={key}
              whileHover={{ y: -2, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={[
                "rounded-xl border px-4 py-3 transition motion-safe:duration-200",
                isNext
                  ? "next-prayer-card border-(--highlight) bg-(--highlight)/15 shadow-[0_0_24px_var(--glow-strong)]"
                  : "border-(--border) bg-(--card-inner)/80 hover:border-(--highlight)/30",
                isPast ? "opacity-60" : "",
              ].join(" ")}
            >
              <p className="text-xs font-medium text-(--text-muted)">{label}</p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-(--text)">{time}</p>
            </MotionLi>
          );
        })}
      </ul>
    </MotionSection>
  );
}
