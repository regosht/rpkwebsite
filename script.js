let hargaProduk = 0;

/* CHECKOUT */

function pilihProduk(nama,harga,id){

    document
        .querySelectorAll(".card")
        .forEach(card =>
            card.classList.remove("selected")
        );

    document
        .getElementById(id)
        .classList.add("selected");

    document
        .getElementById("produkDipilih")
        .value = nama;

    document
        .getElementById("harga")
        .value =
        "Rp " + harga.toLocaleString("id-ID");

    hargaProduk = harga;

    hitungTotal();

    bukaModal();
}

function hitungTotal(){

    let jumlah =
        parseInt(
            document.getElementById("jumlah").value
        ) || 1;

    let total = jumlah * hargaProduk;

    document
        .getElementById("total")
        .value =
        "Rp " +
        total.toLocaleString("id-ID");
}

function bukaModal(){

    document
        .getElementById("modal")
        .style.display = "flex";
}

function tutupModal(){

    document
        .getElementById("modal")
        .style.display = "none";
}

function checkout(){

    let nama =
        document.getElementById("nama").value;

    if(!nama){

        alert("Masukkan Nama");
        return;
    }

    let produk =
        document.getElementById("produkDipilih").value;

    let jumlah =
        document.getElementById("jumlah").value;

    let total =
        document.getElementById("total").value;

    let pesan =
`Halo RPK
Nama: ${nama}
Produk: ${produk}
Jumlah: ${jumlah}
Total: ${total}`;

    let url =
`https://wa.me/6285165814941?text=${encodeURIComponent(pesan)}`;

    window.open(url,"_blank");
}

/* LOGIN */

window.addEventListener("load", () => {

    const status =
        localStorage.getItem("isLogin");

    const username =
        localStorage.getItem("username");

    if(status === "true"){

        document
            .getElementById("authBtn")
            .textContent = "Logout";

        document
            .getElementById("authBtn")
            .onclick = logout;

        document
            .getElementById("userInfo")
            .textContent =
            "Halo, " + username;
    }
});

function bukaLogin(){

    document
        .getElementById("loginModal")
        .style.display = "flex";
}

function tutupLogin(){

    document
        .getElementById("loginModal")
        .style.display = "none";
}

function login(){

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    if(
        username === "admin" &&
        password === "12345"
    ){

        localStorage.setItem("isLogin","true");
        localStorage.setItem("username",username);

        document
            .getElementById("authBtn")
            .textContent = "Logout";

        document
            .getElementById("authBtn")
            .onclick = logout;

        document
            .getElementById("userInfo")
            .textContent =
            "Halo, " + username;

        tutupLogin();

        alert("Login Berhasil");

    }
    else{

        alert("Username atau Password Salah");

    }
}

function logout(){

    localStorage.removeItem("isLogin");
    localStorage.removeItem("username");

    document
        .getElementById("authBtn")
        .textContent = "Login";

    document
        .getElementById("authBtn")
        .onclick = bukaLogin;

    document
        .getElementById("userInfo")
        .textContent = "";
}

window.addEventListener("click",(e)=>{

    if(e.target === document.getElementById("modal"))
        tutupModal();

    if(e.target === document.getElementById("loginModal"))
        tutupLogin();

});

document.addEventListener(
"keydown",
function(e){

    if(e.key === "Escape"){

        tutupModal();
        tutupLogin();
    }
});
