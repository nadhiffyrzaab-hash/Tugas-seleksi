function App() {
  const calonPeserta = [
    { nama: 'Tariq', nilaiUjian: 85 },
    { nama: 'Ziyad', nilaiUjian: 60 },
    { nama: 'Aisyah', nilaiUjian: 92 },
    { nama: 'Fulan', nilaiUjian: 70 },
    { nama: 'Khadijah', nilaiUjian: 88 }
  ];

  
  const pesertaLolos = calonPeserta.filter((peserta) => {
    return peserta.nilaiUjian >= 80;
  });

  
  const daftarNamaLolos = pesertaLolos.map((peserta) => {
    return peserta.nama;
  });

  
  console.log("Daftar Peserta Lolos:", daftarNamaLolos);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Asisten Seleksi Lomba IT</h1>
      <p>Cek tab <b>Console</b> di Inspect Element untuk melihat hasil seleksi!</p>
      
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {daftarNamaLolos.map((nama, index) => (
          <li key={index} style={{ fontSize: '20px', color: 'green' }}>
            ✅ {nama}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;