import { motion } from "framer-motion";

const MotionSection = motion.section;
const MotionTr = motion.tr;

const COLS = [
  { key: "tanggal_lengkap", label: "Tanggal", time: false },
  { key: "hari", label: "Hari", time: false },
  { key: "imsak", label: "Imsak", time: true },
  { key: "subuh", label: "Subuh", time: true },
  { key: "terbit", label: "Terbit", time: true },
  { key: "dhuha", label: "Dhuha", time: true },
  { key: "dzuhur", label: "Dzuhur", time: true },
  { key: "ashar", label: "Ashar", time: true },
  { key: "maghrib", label: "Maghrib", time: true },
  { key: "isya", label: "Isya", time: true },
];

export default function MonthlyTable({ jadwal, highlightDateStr }) {
  if (!jadwal?.length) return null;

  return (
    // Tabel jadwal bulanan, dibuat scroll pada layar kecil
    <MotionSection
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08 }}
      className="card-surface rounded-2xl p-5 shadow-card"
    >
      <h2 className="mb-4 text-sm font-semibold text-(--text)">Jadwal bulanan</h2>
      <div className="table-wrap -mx-1 overflow-x-auto rounded-xl border border(--border)]">
        <table className="min-w-225 w-full border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="sticky top-0 z-10 bg-(--card-inner)/95 backdrop-blur-sm">
              {COLS.map((c) => (
                <th
                  key={c.key}
                  className="whitespace-nowrap border-b border-(--border) px-6 py-3 font-semibold text-(--text-muted)"
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {jadwal.map((row) => {
              const isToday = highlightDateStr && row.tanggal_lengkap === highlightDateStr;
              return (
                <MotionTr
                  key={row.tanggal_lengkap}
                  whileHover={{ backgroundColor: "rgba(237, 201, 99, 0.12)" }}
                  transition={{ duration: 0.15 }}
                  className={[
                    "border-b border-(--border) transition motion-safe:duration-150 hover:bg-(--highlight)/8",
                    isToday ? "bg-(--highlight)/18 font-medium" : "",
                  ].join(" ")}
                >
                  {COLS.map((c) => (
                    <td
                      key={c.key}
                      className={[
                        "whitespace-nowrap px-3 py-2.5 text-(--text)",
                        c.time ? "font-mono tabular-nums" : "",
                      ].join(" ")}
                    >
                      {row[c.key]}
                    </td>
                  ))}
                </MotionTr>
              );
            })}
          </tbody>
        </table>
      </div>
    </MotionSection>
  );
}
