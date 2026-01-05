// 2. ADIM: Ürünler Dizisi
let urunler = [
    { ad: "Kahve", stok: 10, kategori: "İçecek", gorsel: "kahve.jpg" },
    { ad: "Tost", stok: 2, kategori: "Yiyecek", gorsel: "tost.jpg" },
    { ad: "Çay", stok: 25, kategori: "İçecek", gorsel: "cay.jpg" },
    { ad: "Limonata", stok: 3, kategori: "İçecek", gorsel: "limonata.jpg" },
    { ad: "Pasta", stok: 5, kategori: "Tatlı", gorsel: "pasta.jpg" }
];

// 3. ADIM: Tabloyu Ekrana Basan Ana Fonksiyon
function tabloyuYenile(gosterilecekListe = urunler) {
    const tabloGovdesi = document.getElementById("tabloGövdesi");
    
    // Önce tabloyu temizle
    tabloGovdesi.innerHTML = ""; 

    // Listeyi döngüye al
    gosterilecekListe.forEach(urun => {
        let satir = document.createElement("tr");

        // Akıllı Renklendirme Mantığı
        if (urun.stok <= 3) {
            satir.classList.add("stok-dusuk");
        } else {
            satir.classList.add("stok-normal");
        }

        satir.innerHTML = `
            <td><img src="${urun.gorsel}" alt="${urun.ad}" style="width:50px;"></td>
            <td>${urun.ad}</td>
            <td>${urun.kategori}</td>
            <td>${urun.stok}</td>
        `;
        tabloGovdesi.appendChild(satir);
    });
}

// 3. ADIM (Filtreleme): Yazdıkça çalışan fonksiyon
function tabloyuFiltrele() {
    // 1. Inputtan metni al ve küçük harfe çevir (Hata payını siler)
    let aranan = document.getElementById("aramaInput").value.toLowerCase();
    
    // 2. Orijinal "urunler" dizisini filtrele
    let filtrelenenler = urunler.filter(urun => {
        return urun.ad.toLowerCase().includes(aranan);
    });
    
    // 3. Tabloyu sadece filtrelenenlerle tekrar çiz
    tabloyuYenile(filtrelenenler);
}

// 4. ADIM: Ürün Ekleme
function urunEkle() {
    const adInput = document.getElementById("yeniAd");
    const katInput = document.getElementById("yeniKategori");
    const stokInput = document.getElementById("yeniStok");

    // Form alanları boş değilse işlemi yap
    if (adInput.value && katInput.value && stokInput.value) {
        
        // Yeni ürün objesini oluşturuyoruz
        let yeniUrun = {
            ad: adInput.value,
            kategori: katInput.value,
            stok: parseInt(stokInput.value),
            gorsel: "varsayilan.jpg" // BURASI SABİT: Her yeni ürüne bu ismi atıyor
        };

        // 1. Dizinin sonuna ekle (Push)
        urunler.push(yeniUrun); 
        
        // 2. Tabloyu güncel diziyle yeniden çiz
        tabloyuYenile(); 
        
        // 3. Giriş alanlarını temizle
        adInput.value = ""; 
        katInput.value = ""; 
        stokInput.value = "";
    } else {
        alert("Lütfen tüm alanları doldurun!");
    }
}

// Sayfa ilk açıldığında tablo dolsun diye çağırıyoruz
window.onload = function() {
    tabloyuYenile();
};