// ParfümDünyası - Ana JavaScript Dosyası (Ürün Verileri, Sepet Yönetimi ve Form Doğrulama)

const parfumler = [
  {
    id: 1,
    ad: "Noir Mystère",
    kategori: "Erkek",
    fiyat: 1450,
    notalar: "Bergamot, Karabiber, Sedir Ağacı, Amber",
    resim: "images/parfum1.svg",
    populer: true
  },
  {
    id: 2,
    ad: "Rose Velours",
    kategori: "Kadın",
    fiyat: 1620,
    notalar: "Şam Gülü, Şakayık, Beyaz Misk, Vanilya",
    resim: "images/parfum2.svg",
    populer: true
  },
  {
    id: 3,
    ad: "Citrus Breeze",
    kategori: "Unisex",
    fiyat: 1180,
    notalar: "Sicilya Limonu, Yeşil Çay, Vetiver",
    resim: "images/parfum3.svg",
    populer: true
  },
  {
    id: 4,
    ad: "Oud Royal",
    kategori: "Unisex",
    fiyat: 2150,
    notalar: "Agar Ağacı (Oud), Safran, Paçuli, Tütsü",
    resim: "images/parfum4.svg",
    populer: true
  },
  {
    id: 5,
    ad: "Aqua Marine",
    kategori: "Erkek",
    fiyat: 1290,
    notalar: "Deniz Tuzu, Greyfurt, Biberiye, Yosun",
    resim: "images/parfum5.svg",
    populer: false
  },
  {
    id: 6,
    ad: "Vanilla Silk",
    kategori: "Kadın",
    fiyat: 1540,
    notalar: "Madagaskar Vanilyası, Yasemin, Sandal Ağacı",
    resim: "images/parfum6.svg",
    populer: false
  },
  {
    id: 7,
    ad: "Amber Night",
    kategori: "Erkek",
    fiyat: 1790,
    notalar: "Tarçın, Tonka Fasulyesi, Deri, Sıcak Amber",
    resim: "images/parfum7.svg",
    populer: false
  },
  {
    id: 8,
    ad: "Flora Bloom",
    kategori: "Kadın",
    fiyat: 1380,
    notalar: "Portakal Çiçeği, Sümbülteber, Armut",
    resim: "images/parfum8.svg",
    populer: false
  }
];

// LocalStorage üzerinden sepet verisini okuma
function sepetiGetir() {
  const kayitli = localStorage.getItem("parfumDunyasiSepet");
  return kayitli ? JSON.parse(kayitli) : [];
}

// LocalStorage'a sepet verisini kaydetme ve sayacı güncelleme
function sepetiKaydet(sepet) {
  localStorage.setItem("parfumDunyasiSepet", JSON.stringify(sepet));
  sepetSayaciniGuncelle();
}

function sepetSayaciniGuncelle() {
  const sepet = sepetiGetir();
  const toplamAdet = sepet.reduce((toplam, item) => toplam + item.adet, 0);
  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = toplamAdet;
  });
}

// Bildirim (Toast) gösterimi
function bildirimGoster(mesaj) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = mesaj;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Sepete ürün ekleme fonksiyonu
function sepeteEkle(urunId) {
  const urun = parfumler.find(p => p.id === urunId);
  if (!urun) return;

  const sepet = sepetiGetir();
  const mevcut = sepet.find(item => item.id === urunId);

  if (mevcut) {
    mevcut.adet += 1;
  } else {
    sepet.push({ id: urun.id, ad: urun.ad, fiyat: urun.fiyat, resim: urun.resim, adet: 1 });
  }

  sepetiKaydet(sepet);
  bildirimGoster(`"${urun.ad}" sepete eklendi!`);
}

// Ürün kartı HTML şablonu
function urunKartiOlustur(urun) {
  return `
    <article class="product-card">
      <img src="${urun.resim}" alt="${urun.ad}" class="product-img" />
      <div class="product-body">
        <span class="product-category">${urun.kategori}</span>
        <h3 class="product-title">${urun.ad}</h3>
        <p class="product-notes"><strong>Notalar:</strong> ${urun.notalar}</p>
        <div class="product-footer">
          <span class="product-price">${urun.fiyat.toLocaleString("tr-TR")} ₺</span>
          <button class="btn btn-primary" onclick="sepeteEkle(${urun.id})">Sepete Ekle</button>
        </div>
      </div>
    </article>
  `;
}

// Ürünleri dinamik olarak listeleme ve filtreleme
function urunleriListele(kategori = "Tümü", aramaMetni = "") {
  const grid = document.getElementById("urunler-grid");
  if (!grid) return;

  const filtreli = parfumler.filter(p => {
    const kategoriUygun = kategori === "Tümü" || p.kategori === kategori;
    const aramaUygun =
      p.ad.toLowerCase().includes(aramaMetni.toLowerCase()) ||
      p.notalar.toLowerCase().includes(aramaMetni.toLowerCase());
    return kategoriUygun && aramaUygun;
  });

  if (filtreli.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">Aramanıza uygun parfüm bulunamadı.</p>`;
    return;
  }

  grid.innerHTML = filtreli.map(urunKartiOlustur).join("");
}

// Ana sayfadaki öne çıkan parfümleri yükleme
function populerUrunleriYukle() {
  const populerGrid = document.getElementById("populer-urunler");
  if (!populerGrid) return;
  const populerler = parfumler.filter(p => p.populer);
  populerGrid.innerHTML = populerler.map(urunKartiOlustur).join("");
}

// Sepet sayfasını render etme
function sepetSayfasiniYukle() {
  const listeEl = document.getElementById("sepet-listesi");
  if (!listeEl) return;

  const sepet = sepetiGetir();
  const araToplamEl = document.getElementById("ara-toplam");
  const kargoEl = document.getElementById("kargo-ucreti");
  const genelToplamEl = document.getElementById("genel-toplam");

  if (sepet.length === 0) {
    listeEl.innerHTML = `<p style="color: var(--text-muted); text-align:center; padding: 2rem 0;">Sepetiniz şu anda boş. <a href="urunler.html" style="color: var(--gold); text-decoration: underline;">Koleksiyonu keşfedin.</a></p>`;
    araToplamEl.textContent = "0 ₺";
    kargoEl.textContent = "0 ₺";
    genelToplamEl.textContent = "0 ₺";
    return;
  }

  listeEl.innerHTML = sepet
    .map(
      item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <img src="${item.resim}" alt="${item.ad}" />
          <div>
            <h4>${item.ad}</h4>
            <small style="color: var(--gold);">${item.fiyat.toLocaleString("tr-TR")} ₺</small>
          </div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="adetDegistir(${item.id}, -1)">-</button>
          <span>${item.adet}</span>
          <button class="qty-btn" onclick="adetDegistir(${item.id}, 1)">+</button>
          <button class="btn btn-danger" onclick="urunuSil(${item.id})">Sil</button>
        </div>
      </div>
    `
    )
    .join("");

  const araToplam = sepet.reduce((t, i) => t + i.fiyat * i.adet, 0);
  const kargo = araToplam >= 2000 ? 0 : 75;
  const genelToplam = araToplam + kargo;

  araToplamEl.textContent = `${araToplam.toLocaleString("tr-TR")} ₺`;
  kargoEl.textContent = kargo === 0 ? "Ücretsiz" : `${kargo} ₺`;
  genelToplamEl.textContent = `${genelToplam.toLocaleString("tr-TR")} ₺`;
}

function adetDegistir(id, fark) {
  let sepet = sepetiGetir();
  const urun = sepet.find(i => i.id === id);
  if (!urun) return;
  urun.adet += fark;
  if (urun.adet <= 0) {
    sepet = sepet.filter(i => i.id !== id);
  }
  sepetiKaydet(sepet);
  sepetSayfasiniYukle();
}

function urunuSil(id) {
  const sepet = sepetiGetir().filter(i => i.id !== id);
  sepetiKaydet(sepet);
  sepetSayfasiniYukle();
  bildirimGoster("Ürün sepetten çıkarıldı.");
}

function siparisiTamamla() {
  const sepet = sepetiGetir();
  if (sepet.length === 0) {
    bildirimGoster("Sepetiniz boş, sipariş oluşturulamadı.");
    return;
  }
  localStorage.removeItem("parfumDunyasiSepet");
  sepetSayaciniGuncelle();
  sepetSayfasiniYukle();
  const onay = document.getElementById("siparis-onay");
  if (onay) {
    onay.style.display = "block";
  }
}

// Koku Rehberi / Öneri Formu Doğrulama
function kokuRehberiBaslat() {
  const form = document.getElementById("koku-formu");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const kokuTipi = document.getElementById("koku-tipi").value;
    const kullanim = document.getElementById("kullanim-zamani").value;
    const sonucBox = document.getElementById("oneri-sonuc");

    let onerilen = parfumler[0];
    if (kokuTipi === "ciceksi") onerilen = parfumler[1];
    else if (kokuTipi === "ferah") onerilen = kullanim === "gunduz" ? parfumler[2] : parfumler[4];
    else if (kokuTipi === "odunsu") onerilen = kullanim === "gece" ? parfumler[3] : parfumler[0];
    else if (kokuTipi === "tatli") onerilen = parfumler[5];

    sonucBox.style.display = "block";
    sonucBox.innerHTML = `
      <strong>Size Özel Parfüm Önerimiz: ${onerilen.ad} (${onerilen.kategori})</strong><br/>
      <span>Notalar: ${onerilen.notalar} — Fiyat: ${onerilen.fiyat.toLocaleString("tr-TR")} ₺</span><br/><br/>
      <button type="button" class="btn btn-primary" onclick="sepeteEkle(${onerilen.id})">Önerilen Parfümü Sepete Ekle</button>
    `;
  });
}

// İletişim Formu Doğrulama (Validation)
function iletisimFormuBaslat() {
  const form = document.getElementById("iletisim-formu");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let gecerli = true;

    const adSoyad = document.getElementById("ad-soyad");
    const email = document.getElementById("email");
    const mesaj = document.getElementById("mesaj");

    const errAd = document.getElementById("err-ad");
    const errEmail = document.getElementById("err-email");
    const errMesaj = document.getElementById("err-mesaj");

    errAd.style.display = "none";
    errEmail.style.display = "none";
    errMesaj.style.display = "none";

    if (adSoyad.value.trim().length < 3) {
      errAd.style.display = "block";
      gecerli = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      errEmail.style.display = "block";
      gecerli = false;
    }

    if (mesaj.value.trim().length < 10) {
      errMesaj.style.display = "block";
      gecerli = false;
    }

    if (gecerli) {
      document.getElementById("iletisim-basari").style.display = "block";
      form.reset();
    }
  });
}

// Sayfa yüklendiğinde çalışacak olaylar
document.addEventListener("DOMContentLoaded", () => {
  sepetSayaciniGuncelle();
  populerUrunleriYukle();
  urunleriListele();
  sepetSayfasiniYukle();
  kokuRehberiBaslat();
  iletisimFormuBaslat();

  // Mobil menü aç/kapat
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Kategori filtreleme butonları
  let seciliKategori = "Tümü";
  const aramaInput = document.getElementById("arama-input");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      seciliKategori = btn.dataset.kategori;
      urunleriListele(seciliKategori, aramaInput ? aramaInput.value : "");
    });
  });

  if (aramaInput) {
    aramaInput.addEventListener("input", () => {
      urunleriListele(seciliKategori, aramaInput.value);
    });
  }
});
