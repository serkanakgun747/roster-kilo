# Roster & Kilo

Tek kullanıcılı, çevrimdışı çalışan telefon uygulaması: roster, vardiya, yol planı ve kilo takibi.

- Adres: https://serkanakgun747.github.io/roster-kilo/
- Telefonda tarayıcıyla bir kez aç, "Ana Ekrana Ekle" de. Sonra internetsiz de açılır.
- Veriler yalnızca cihazda saklanır; bu depoda kişisel veri yoktur.

## Otomatik güncelleme
- `data.json` şifreli veri dosyasıdır (AES-256-GCM). Anahtar depoda yoktur; uygulamaya bir kez Claude sürümünden yedekle gelir.
- Claude her güncellemede `RK_KEY=... node tools/sifrele.mjs state.json > data.json` ile dosyayı yeniler.
