# FEVER PARFUMS — Kurumsal E-Ticaret Sitesi

**FEVER PARFUMS** (`@fever.parfum`) için beyaz porselen arka plan ve 24 ayar altın varak (metallic gold) tasarım diliyle hazırlanmış, Tailwind CSS CDN tabanlı, Hostinger statik yayınlamaya tamamen hazır kurumsal e-ticaret sitesi.

## Koleksiyon (Matcap 100 ml)
1. **MATCAP ROUGE** (Kırmızı — Baccarat Rouge 540 Tarzı): Safran, Yasemin, Amber, Ambroksan, Sedir Ağacı
2. **MATCAP EROS** (Lacivert — Versace Eros Tarzı): Nane, Yeşil Elma, Tonka, Vanilya
3. **NARCOTIQUE** (Antrasit — Fleur Narcotique Tarzı): Bergamot, Liçi, Şeftali, Yasemin, Beyaz Misk
4. **GREEN SERIES** (Yeşil — Black Afgano Tarzı): Aromatik Yeşil Notalar, Kahve, Tütün, Tütsü, Ud Ağacı

## Öne Çıkan Özellikler
- **Tıklanabilir Ürün Galerisi**: Her ürün kartında ve detay penceresinde stüdyo şişe çekimi, kutu/nota görseli ve koleksiyon görünümü arasında geçiş.
- **Detaylı Ürün İnceleme Penceresi**: Üst/Kalp/Dip koku piramidi ile **Kalıcılık / Yayılım / Afrodizyak** performans barları.
- **2'li Avantaj Seti Oluşturucu (Gündüz + Gece)**: Anlık indirim ve kazanç hesaplamalı ikili set seçici.
- **Çalışan Alışveriş Sepeti**: Tekli ürün ve 2'li set desteği, adet kontrolü ve tarayıcı hafızası (`localStorage`).
- **Dolap & Instagram DM Entegrasyonu**: Ürün bazlı Dolap ilan linki ve tek tıkla düzenli Instagram DM sipariş metni kopyalama.
- **Fiyat, Link & Görsel Güncelleme Paneli**: Sağ üstteki **Yönetim** butonundan tüm fiyatlar, 2'li set tutarı, Dolap linkleri, Instagram kullanıcı adı ve fotoğraf yolları anında güncellenebilir.

## Hostinger'da Yayınlama (Deploy)
### Yöntem 1: Hostinger Git Entegrasyonu (Önerilen)
1. Hostinger hPanel &rarr; **Gelişmiş (Advanced)** &rarr; **Git** bölümüne gidin.
2. Repo URL olarak `https://github.com/alpermsencan/fever-parfum.git` ve dal olarak **`main`** seçin.
3. Kurulum dizinini `public_html` (boş bırakın) olarak onaylayıp **Oluştur** ve **Dağıt (Deploy)** butonlarına tıklayın.

### Yöntem 2: Dosya Yöneticisi (Sürükle-Bırak)
1. `index.html` dosyası ile `assets/` klasörünü doğrudan Hostinger `public_html` dizinine yükleyin.

## Kendi Gerçek Fotoğraflarınızı Değiştirme
`assets/images/` klasöründeki ilgili dosya adlarını koruyarak kendi fotoğraflarınızı üzerine yazabilirsiniz veya site içindeki **Yönetim** panelinden yeni görsel yollarını/URL'lerini girebilirsiniz:
- `assets/images/fever-logo.jpg`
- `assets/images/hero-collection.jpg`
- `assets/images/matcap-rouge-studio.jpg` / `matcap-rouge-notes.jpg`
- `assets/images/matcap-eros-studio.jpg` / `matcap-eros-notes.jpg`
- `assets/images/narcotique-studio.jpg` / `narcotique-notes.jpg`
- `assets/images/green-series-studio.jpg` / `green-series-notes.jpg`
