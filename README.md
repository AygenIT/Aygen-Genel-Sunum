# Aygen Genel Sunum

AYGEN 2026 kurumsal sunumu. 32 slayt, animasyonlar ve Three.js ile oluşturulan etkileşimli 3D lokasyonlar içerir.

**Canlı sunum:** https://aygenit.github.io/Aygen-Genel-Sunum/

## Çalıştırma

`index.html` dosyasını Chrome veya Edge ile açın. Tüm görseller, fontlar, animasyonlar ve Three.js motoru `assets/` klasöründe bulunur; harici CDN veya derleme adımı gerekmez.

Yerel HTTP önizlemesi için proje klasöründe `python -m http.server 8080` komutunu çalıştırıp http://localhost:8080/ adresini açabilirsiniz.

## Sunum kontrolleri

- Sağ/sol ok, Space veya PageDown/PageUp: slayt değiştirir.
- `O`: sunum haritasını açar.
- `F`: tam ekran.
- Home/End: ilk/son slayt.
- `R`: aktif 3D lokasyonu yeniden inşa eder.
- `X`: depolama tesisi kesitini açar/kapatır.
- 3D sahnede sürükleme: döndürme; tekerlek: yakınlaştırma; sağ tuşla sürükleme: kaydırma.
- Fotoğraflara ve sertifikalara tıklama: büyük görüntü.

## GitHub Pages

Yayın kaynağı `main` dalının kök dizinidir (`/`). `.nojekyll` dosyası statik dosyaların doğrudan yayınlanmasını sağlar. Dosya yolları göreli olduğu için repo altındaki Pages adresinde çalışır.

Güncellemeleri `main` dalına gönderdiğinizde GitHub Pages sunumu yeniden yayınlar. `index.html` ve `assets/` klasörünü birlikte koruyun.

Three.js r170, MIT lisansı altında dağıtılır; lisans metni `assets/js/THREE-LICENSE.txt` dosyasındadır. AYGEN içerikleri ve marka varlıkları hak sahiplerine aittir.
