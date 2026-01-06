import supabase from '../lib/supabase.js';

export async function getPosts() {
  try {
const { data, error } = await supabase
  .from('posts')
  .select(`
    id,
    title,
    content,
    image_url,
    user:users (
      id,
      name
    )
  `);

    // jika tidak ada error dan data ada
    if(!error && data) {
        console.log("Data posts berhasil diambil:", data);
        return data;
    }
    if (error) throw error; // Paksa masuk ke catch jika ada error dari database

    // If-Else tambahan jika data kosong tapi tidak error secara sistem
    if (data.length === 0) {
        console.log("Belum ada posts.");
    }

  } catch (err) {
    // Menangani error fatal (misal: gagal konek ke server Supabase)
    alert("Koneksi gagal! Silakan cek internet Anda.");
    console.error("Fatal Error:", err.message);
  }
}

