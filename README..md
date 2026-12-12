# BSM Staj ve İş İlanı Panosu

- **Geliştirici:** Adın Soyadın
- **Canlı Site (GitHub Pages):** https://<KULLANICI-ADIN>.github.io/webtek-ilan-panosu/

## Adım Adım Yapılanlar

- **Adım 0-1 (Depo ve HTML İskeleti):** GitHub üzerinde `webtek-ilan-panosu` deposu oluşturuldu, GitHub Pages yayına alındı ve anlamsal HTML5 etiketleriyle (`header`, `nav`, `main`, `section`, `footer`) sayfa iskeleti kuruldu.
- **Adım 2 (Başvuru Formu):** `required`, `type="email"`, `type="url"` ve `pattern` doğrulamalarıyla başvuru formu eklendi; `form.js` ile sayfa yenilenmeden bildirim gösterilmesi sağlandı.
- **Adım 3 (Tema ve Renk Değişkenleri):** `stil.css` dosyasında `:root` altında `--ton: 64` özel değişkeni tanımlanarak sitenin renk paleti oluşturuldu.
- **Adım 4 (Duyarlı Izgara):** `#ilanlar` listesi CSS Grid (`repeat(auto-fit, minmax(290px, 1fr))`) ile mobil ekranda tek sütun, geniş ekranda çok sütunlu olacak şekilde düzenlendi.
- **Adım 5 (Veriden Kart Üretme):** `app.js` içindeki `fetch` ve JSON okuma eksikleri tamamlandı; `ilanlar.json` dosyasına 9 ve 10 numaralı iki yeni ilan eklendi.
- **Adım 6 (Süzgeç ve Arama):** Alana göre seçim kutusu (`#alan`) ve pozisyon/firma adına göre canlı arama kutusu (`#arama`) birlikte çalışacak şekilde kodlandı.
- **Adım 7 (Başvuracaklarım ve Kalıcılık):** Olay delegasyonu ile kartlara ekle/çıkar düğmesi eklendi; seçilen ilan ID'leri `localStorage` üzerinde `basvuracaklarim` anahtarıyla saklandı.
- **Adım 8 (ES Modülleri):** Veri çekme işlevi `veri.js` modülüne ayrıldı ve `app.js` içerisine `import` edilerek kod modüler hale getirildi.

## Yapay Zekâ Kullanımı

Adımların planlanması, CSS düzenlemeleri, JavaScript hata ayıklama ve modül yapısının oluşturulması süreçlerinde yapay zekâdan rehberlik ve kod kontrolü desteği alınmış; tüm adımlar Live Server ve DevTools üzerinde test edilerek uygulanmıştır.