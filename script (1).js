const form = document.getElementById("formIdentitas");

form.addEventListener("submit", function(e){

    let valid = true;

    // Ambil input
    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const prodi = document.getElementById("prodi").value;
    const email = document.getElementById("email").value.trim();
    const alamat = document.getElementById("alamat").value.trim();

    // Reset error
    document.getElementById("errorNama").innerHTML = "";
    document.getElementById("errorNim").innerHTML = "";
    document.getElementById("errorProdi").innerHTML = "";
    document.getElementById("errorEmail").innerHTML = "";
    document.getElementById("errorAlamat").innerHTML = "";

    // Validasi Nama
    if(nama === ""){
        document.getElementById("errorNama").innerHTML = "Nama wajib diisi";
        valid = false;
    }

    // Validasi NIM
    if(nim === ""){
        document.getElementById("errorNim").innerHTML = "NIM wajib diisi";
        valid = false;
    } else if(isNaN(nim)){
        document.getElementById("errorNim").innerHTML = "NIM harus berupa angka";
        valid = false;
    }

    // Validasi Prodi
    if(prodi === ""){
        document.getElementById("errorProdi").innerHTML = "Pilih program studi";
        valid = false;
    }

    // Validasi Email
    if(email === ""){
        document.getElementById("errorEmail").innerHTML = "Email wajib diisi";
        valid = false;
    }

    // Validasi Alamat
    if(alamat === ""){
        document.getElementById("errorAlamat").innerHTML = "Alamat wajib diisi";
        valid = false;
    }

    if(!valid){
        e.preventDefault();
    }

});