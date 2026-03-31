const BASE = "https://equran.id/api/v2/shalat";
//${BASE} adalah template literal (string dinamis) di JavaScript
// Artinya: mengambil nilai dari variabel BASE

// Helper fetch dengan validasi response + format error yang rapi
async function getData(url, options) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    if (result?.code !== 200) {
      throw new Error(result?.message || "Permintaan gagal");
    }

    return result;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

export async function fetchProvinsi() {
  const url = `${BASE}/provinsi`;
  return getData(url);
}

export async function fetchKabkota(provinsi) {
  const url = `${BASE}/kabkota`;
  return getData(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ provinsi }),
  });
}

export async function fetchJadwal({ provinsi, kabkota, bulan, tahun }) {
  const url = BASE;
  return getData(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      provinsi,
      kabkota,
      bulan: Number(bulan),
      tahun: Number(tahun),
    }),
  });
}
