let kavramlar = [];

const durum = document.querySelector("#durum");
const kartAlani = document.querySelector(".kartlar");

async function kavramlariYukle() {
  durum.textContent = "Kavramlar yükleniyor...";
  try {
    const cevap = await fetch("kavramlar.json");
    if (!cevap.ok) throw new Error("HTTP " + cevap.status);
    kavramlar = await cevap.json();
    durum.textContent = "";
    kartlariCiz(kavramlar);
  } catch (hata) {
    durum.textContent = "Kavramlar yüklenemedi.";
    console.log(hata);
  }
}

function kartlariCiz(liste) {
  kartAlani.replaceChildren();


    if (liste.length === 0) {
    durum.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durum.textContent = liste.length + " kavram gösteriliyor";
  }

  for (const kavram of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h3");
    baslik.textContent = kavram.terim + " ";

    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = kavram.ingilizce;
    baslik.append(ingilizce);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + kavram.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    ornek.textContent = "Örnek: " + kavram.ornek;

    kart.append(baslik, etiket, tanim, ornek);
    kartAlani.append(kart);
  }
}


const aramaKutusu = document.querySelector("#arama");
const dugmeler = document.querySelectorAll(".hafta-dugmeleri button");
let seciliHafta = "Tümü";

function suz() {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter((k) => {
    const haftaUyuyor = seciliHafta === "Tümü" || "Hafta " + k.hafta === seciliHafta;
    const aramaUyuyor = k.terim.toLocaleLowerCase("tr").includes(aranan) ||
      k.tanim.toLocaleLowerCase("tr").includes(aranan);
    return haftaUyuyor && aramaUyuyor;
  });

  kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", suz);

for (const dugme of dugmeler) {
  dugme.addEventListener("click", () => {
    seciliHafta = dugme.textContent;
        for (const d of dugmeler) d.classList.remove("secili");
    dugme.classList.add("secili");
    suz();
  });
}
// tema dugmesi (ek ozellik)
const temaDugmesi = document.querySelector("#tema-dugmesi");
temaDugmesi.addEventListener("click", () => {
  const koyuMu = document.body.classList.toggle("koyu");
  temaDugmesi.textContent = koyuMu ? "Açık tema" : "Koyu tema";
});
kavramlariYukle();