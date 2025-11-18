function cekKelulusan() {
  let nilaiInput = document.getElementById("nilai").value;
  let hadirInput = document.getElementById("hadir").value;
  let hasil = "";
  if (!nilaiInput || !hadirInput) {
    hasil = "⚠️nilai dan kehadiran harus diisi⚠️";
    document.getElementById("hasil").innerHTML = hasil;
    document.getElementById("hasil").style.color = "c039"
    return;
  }
  
  if (
    (nilaiInput >= 90 && hadirInput >= 95) ||
    (nilaiInput >= 95 && hadirInput >= 80) ||
    (nilaiInput >= 75 && hadirInput >= 98)
    
  ) {
    hasil = "🥳 congratulation🥳"
    
  } else if (nilaiInput >= 81 && hadirInput >= 76) {
    hasil = "Boleh juga lu bisa lulus Orang Dalem ya🤭"
  }
  else {
    hasil = "😜Yaa kasiaan ga Lulus🖕"
  }
  document.getElementById("hasil").innerHTML = hasil
}