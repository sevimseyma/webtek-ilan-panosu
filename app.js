const ADRES = "ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);
const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem(DEPO_ANAHTARI) ?? "[]");

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const listedeMi = basvuracaklarim.includes(ilan.id);
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = listedeMi ? "basvur ekli" : "basvur";
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulenler = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metinUyuyor =
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUyuyor && metinUyuyor;
  });

  ciz(suzulenler);
}

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);
  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((kayitliId) => kayitliId !== id);
  } else {
    basvuracaklarim.push(id);
  }

  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
  suz();
});

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`);
    ilanlar = await yanit.json();
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();