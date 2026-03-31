import { useEffect, useState } from "react";
import { fetchJadwal, fetchKabkota, fetchProvinsi } from "./api/equran";
import Header from "./components/Header.jsx";
import SelectLocation from "./components/SelectLocation.jsx";
import NextPrayer from "./components/NextPrayer.jsx";
import TodaySchedule from "./components/TodaySchedule.jsx";
import MonthlyTable from "./components/MonthlyTable.jsx";
import Loader from "./components/Loader.jsx";
import { getNextFardPrayer, getTodayRow } from "./utils/prayerTime";

// Nama key untuk menyimpan pilihan user di localStorage
const STORAGE_KEY = "ipta_jadwal_pref_v1";

// Ambil pilihan terakhir user (provinsi, kab/kota, bulan)
function readPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return typeof p === "object" && p ? p : null;
  } catch {
    return null;
  }
}

// Simpan pilihan user terbaru ke localStorage
function writePrefs(partial) {
  try {
    const prev = readPrefs() || {};
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prev, ...partial }));
  } catch {
    return;
  }
}

export default function App() {
  // theme: "light" atau "dark"
  const [theme, setTheme] = useState(() => localStorage.getItem("ipta_theme") || "light");

  const [provinsiList, setProvinsiList] = useState([]);
  const [provinsi, setProvinsi] = useState("");
  const [kabkotaList, setKabkotaList] = useState([]);
  const [kabkota, setKabkota] = useState("");

  const [bulan, setBulan] = useState(() => {
    const p = readPrefs();
    const b = p?.bulan;
    if (typeof b === "number" && b >= 1 && b <= 12) return b;
    return new Date().getMonth() + 1;
  });

  const [schedule, setSchedule] = useState(null);
  const [error, setError] = useState(null);

  const [loadProv, setLoadProv] = useState(true);
  const [loadKota, setLoadKota] = useState(false);
  const [loadJadwal, setLoadJadwal] = useState(false);

  const [now, setNow] = useState(() => new Date());

  // Tahun dipakai untuk request jadwal shalat bulanan
  const tahun = now.getFullYear();

  // Terapkan tema ke atribut <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ipta_theme", theme);
  }, [theme]);

  // Jam real-time (untuk countdown)
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Step 1: load daftar provinsi saat pertama kali aplikasi dibuka
  useEffect(() => {
    let isActive = true;
    async function loadProvinsi() {
      setLoadProv(true);
      setError(null);
      try {
        const res = await fetchProvinsi();
        if (!isActive) return;
        const list = res.data ?? [];
        setProvinsiList(list);
        const saved = readPrefs();
        if (saved?.provinsi && list.includes(saved.provinsi)) setProvinsi(saved.provinsi);
      } catch (e) {
        if (!isActive) return;
        setError(e?.message || "Gagal memuat daftar provinsi.");
      } finally {
        if (isActive) setLoadProv(false);
      }
    }
    loadProvinsi();
    return () => {
      isActive = false;
    };
  }, []);

  // Step 2: load daftar kabupaten/kota saat provinsi dipilih
  useEffect(() => {
    if (!provinsi) {
      setKabkotaList([]);
      setKabkota("");
      setSchedule(null);
      return;
    }

    let isActive = true;
    async function loadKabkota() {
      setLoadKota(true);
      setError(null);
      try {
        const res = await fetchKabkota(provinsi);
        if (!isActive) return;
        const list = res.data ?? [];
        setKabkotaList(list);
        const saved = readPrefs();
        const canUseSaved =
          saved?.kabkota && saved?.provinsi === provinsi && list.includes(saved.kabkota);
        if (canUseSaved) {
          setKabkota(saved.kabkota);
        } else {
          setKabkota("");
          setSchedule(null);
        }
      } catch (e) {
        if (!isActive) return;
        setKabkotaList([]);
        setKabkota("");
        setSchedule(null);
        setError(e?.message || "Gagal memuat kabupaten/kota.");
      } finally {
        if (isActive) setLoadKota(false);
      }
    }
    loadKabkota();
    return () => {
      isActive = false;
    };
  }, [provinsi]);

  // Step 3: load jadwal bulanan saat provinsi + kab/kota + bulan sudah dipilih
  useEffect(() => {
    if (!provinsi || !kabkota) {
      setSchedule(null);
      return;
    }

    let isActive = true;
    async function loadJadwal() {
      setLoadJadwal(true);
      setError(null);
      try {
        const res = await fetchJadwal({ provinsi, kabkota, bulan, tahun });
        if (!isActive) return;
        setSchedule(res.data);
        writePrefs({ provinsi, kabkota, bulan });
      } catch (e) {
        if (!isActive) return;
        setSchedule(null);
        setError(e?.message || "Gagal memuat jadwal shalat.");
      } finally {
        if (isActive) setLoadJadwal(false);
      }
    }
    loadJadwal();
    return () => {
      isActive = false;
    };
  }, [provinsi, kabkota, bulan, tahun]);

  // ambil array jadwal per tanggal dari hasil API
  const jadwal = schedule?.jadwal;

  // jadwal untuk tanggal hari ini
  const todayRow = getTodayRow(jadwal, tahun, bulan, now);

  // menentukan shalat fardu berikutnya (label + waktu target)
  const nextInfo = getNextFardPrayer(jadwal, tahun, bulan, now);

  const countdownMs = nextInfo ? nextInfo.target.getTime() - now.getTime() : 0;

  const clock = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const highlightDateStr =
    now.getFullYear() === tahun && now.getMonth() + 1 === bulan
      ? `${tahun}-${String(bulan).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
      : null;

  function onProvinsi(v) {
    setProvinsi(v);
    setKabkota("");
    setSchedule(null);
  }

  function onKabkota(v) {
    setKabkota(v);
    if (!v) setSchedule(null);
  }

  function onBulan(b) {
    setBulan(b);
    writePrefs({ bulan: b });
  }

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  const locationLine =
    schedule?.provinsi && schedule?.kabkota
      ? `${schedule.kabkota}, ${schedule.provinsi}`
      : provinsi && kabkota
        ? `${kabkota}, ${provinsi}`
        : "";

  const loadingAny = loadProv || loadKota || loadJadwal;
  let loadingLabel = "Memuat jadwal shalat…";
  if (loadProv) loadingLabel = "Memuat provinsi…";
  if (!loadProv && loadKota) loadingLabel = "Memuat kabupaten/kota…";

  return (
    <div className="app-bg min-h-screen font-sans text-[var(--text)]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-20%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[var(--glow-orb)] blur-3xl" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[380px] w-[480px] rounded-full bg-[var(--glow-orb-2)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        {error ? (
          <div
            className="mb-6 rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-100 animate-fade-in"
            role="alert"
          >
            {error}
          </div>
        ) : null}

        <div className="flex flex-col gap-6">
          <SelectLocation
            provinsiList={provinsiList}
            kabkotaList={kabkotaList}
            provinsi={provinsi}
            kabkota={kabkota}
            bulan={bulan}
            onProvinsi={onProvinsi}
            onKabkota={onKabkota}
            onBulan={onBulan}
            disabledProvinsi={loadProv}
            disabledKabkota={loadKota}
          />

          {/* UI menyesuaikan state: loading / data siap / empty */}
          {loadingAny ? (
            <Loader label={loadingLabel} />
          ) : provinsi && kabkota && schedule ? (
            <div className="contents">
              <div className="grid gap-6 lg:grid-cols-2">
                <NextPrayer
                  nextInfo={nextInfo}
                  clock={clock}
                  countdownMs={countdownMs}
                  locationLine={locationLine}
                />
                <TodaySchedule
                  row={todayRow}
                  nextKey={nextInfo?.key}
                  tahun={tahun}
                  bulanApi={bulan}
                />
              </div>
              <MonthlyTable jadwal={jadwal} highlightDateStr={highlightDateStr} />
            </div>
          ) : (
            <p className="text-center text-sm text-[var(--text-muted)] animate-fade-in">
              Pilih provinsi dan kabupaten/kota untuk menampilkan jadwal.
            </p>
          )}
        </div>

        <footer className="mt-14 text-center text-xs text-[var(--text-muted)] animate-fade-in">
          <div>
            Sumber data:{" "}
            <a
              href="https://equran.id"
              className="underline decoration-[var(--highlight)]/50 underline-offset-2 transition hover:text-[var(--highlight)]"
              target="_blank"
              rel="noreferrer"
            >
              equran.id
            </a>
          </div>
          <div>Website by Wildan Adriansyah</div>
        </footer>
      </div>
    </div>
  );
}
