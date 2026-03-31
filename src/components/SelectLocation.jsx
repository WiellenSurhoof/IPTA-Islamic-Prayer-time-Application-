const MONTHS = [
  { value: 1, label: "Januari" },
  { value: 2, label: "Februari" },
  { value: 3, label: "Maret" },
  { value: 4, label: "April" },
  { value: 5, label: "Mei" },
  { value: 6, label: "Juni" },
  { value: 7, label: "Juli" },
  { value: 8, label: "Agustus" },
  { value: 9, label: "September" },
  { value: 10, label: "Oktober" },
  { value: 11, label: "November" },
  { value: 12, label: "Desember" },
];

function SelectField({ id, label, value, onChange, disabled, children }) {
  return (
    <div className="flex flex-1 flex-col gap-2 min-w-140px">
      <label htmlFor={id} className="text-xs font-medium text-(--text-muted)">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="select-field rounded-xl px-3 py-2.5 text-sm text-(--text) outline-none transition hover:border-(--highlight)/50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {children}
      </select>
    </div>
  );
}

export default function SelectLocation({
  provinsiList,
  kabkotaList,
  provinsi,
  kabkota,
  bulan,
  onProvinsi,
  onKabkota,
  onBulan,
  disabledProvinsi,
  disabledKabkota,
}) {
  return (
    // Bagian input: pilih provinsi, kabupaten/kota, dan bulan
    <section className="card-surface rounded-2xl p-5 shadow-card animate-fade-in">
      <h2 className="mb-4 text-sm font-semibold text-(--text)">Lokasi & periode</h2>
      <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap">
        <SelectField
          id="provinsi"
          label="Provinsi"
          value={provinsi}
          onChange={onProvinsi}
          disabled={disabledProvinsi || !provinsiList.length}
        >
          <option value="">Pilih provinsi</option>
          {provinsiList.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </SelectField>
        <SelectField
          id="kabkota"
          label="Kabupaten / Kota"
          value={kabkota}
          onChange={onKabkota}
          disabled={disabledKabkota || !provinsi || !kabkotaList.length}
        >
          <option value="">{provinsi ? "Pilih kabupaten/kota" : "—"}</option>
          {kabkotaList.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </SelectField>
        <SelectField id="bulan" label="Bulan" value={String(bulan)} onChange={(v) => onBulan(Number(v))}>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </SelectField>
      </div>
    </section>
  );
}
