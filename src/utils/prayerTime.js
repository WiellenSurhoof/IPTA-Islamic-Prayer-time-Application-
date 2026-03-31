const PRAYER_ORDER = [
  { key: "subuh", label: "Subuh" },
  { key: "dzuhur", label: "Dzuhur" },
  { key: "ashar", label: "Ashar" },
  { key: "maghrib", label: "Maghrib" },
  { key: "isya", label: "Isya" },
];

// Membuat Date dari waktu shalat yang berupa string "HH:mm"
export function atTimeOnDay(year, monthApi, day, timeStr) {
  const [h, min] = timeStr.split(":").map(Number);
  return new Date(year, monthApi - 1, day, h, min, 0, 0);
}

// Mengubah selisih waktu (ms) menjadi format "HH:MM:SS"
export function formatCountdown(ms) {
  if (ms < 0) ms = 0;
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function getTodayRow(jadwal, tahun, bulanApi, now = new Date()) {
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  if (y !== tahun || m !== bulanApi) return null;
  return jadwal?.find((r) => r.tanggal === d) ?? null;
}

// Menentukan shalat fardu berikutnya berdasarkan waktu sekarang
export function getNextFardPrayer(jadwal, tahun, bulanApi, now = new Date()) {
  if (!jadwal?.length) return null;

  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();

  const pad = (n) => String(n).padStart(2, "0");
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`;

  const sameCalendarMonth = y === tahun && m === bulanApi;

  if (sameCalendarMonth) {
    const todayRow = jadwal.find((r) => r.tanggal === d);
    if (todayRow) {
      for (const p of PRAYER_ORDER) {
        const t = atTimeOnDay(tahun, bulanApi, d, todayRow[p.key]);
        if (t > now) return { label: p.label, key: p.key, target: t };
      }
    }
  }

  const tomorrowRow = jadwal.find((r) => r.tanggal_lengkap === tomorrowStr);
  if (tomorrowRow) {
    const t = atTimeOnDay(
      tomorrow.getFullYear(),
      tomorrow.getMonth() + 1,
      tomorrow.getDate(),
      tomorrowRow.subuh
    );
    return { label: "Subuh", key: "subuh", target: t };
  }

  if (sameCalendarMonth) {
    const todayRow = jadwal.find((r) => r.tanggal === d);
    if (todayRow) {
      const t = atTimeOnDay(tahun, bulanApi, d, todayRow.subuh);
      t.setDate(t.getDate() + 1);
      return { label: "Subuh", key: "subuh", target: t };
    }
  }

  return null;
}

export { PRAYER_ORDER };
