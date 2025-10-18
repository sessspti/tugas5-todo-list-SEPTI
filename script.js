const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const nilai = input.value.trim();

    if (input.value.trim() === "") {
        errorMessage.textContent = "Harus diisi ya!!";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    }

    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

    // elemen li baru
    const itemBaru = document.createElement("li");
    itemBaru.textContent = nilai;
    list.append(itemBaru);

    // selesai
    const selesaiBtn = document.createElement("button");
    // isi buttonnya 
    selesaiBtn.textContent = "✅";
    // tambah kelas selesai buat css
    selesaiBtn.classList.add("selesai");

    selesaiBtn.addEventListener("click", function(selesai) {
        // ga bikin li lain ikut selesai
        selesai.stopPropagation();
        // agar stlh di klik selesai tampilannya ikut css/normal lagi
        itemBaru.classList.toggle("selesai");
    });

    //  hapus
    const hapusBtn = document.createElement("button");
    hapusBtn.textContent = "❌";
    hapusBtn.classList.add("hapus");

    // klik hapus tidak ikut memicu klik pada li
    hapusBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        itemBaru.remove();
    });

    // gabung tombol hapus selesai ke dalam li
    itemBaru.appendChild(selesaiBtn);
    itemBaru.appendChild(hapusBtn);

    // tambahkan li ke dalam daftar
    list.appendChild(itemBaru);

    // Kosongkan input lagi
    input.value = "";
});