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

aramaKutusu.addEventListener("input", () => {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter((k) =>
    k.terim.toLocaleLowerCase("tr").includes(aranan) ||
    k.tanim.toLocaleLowerCase("tr").includes(aranan)
  );

  kartlariCiz(sonuc);
});
kavramlariYukle();
