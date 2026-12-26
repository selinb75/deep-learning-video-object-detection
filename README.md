# Video Tabanlı Nesne Tespiti
Hugging Face, Transformers.js ve GELAN-C modeli kullanılarak geliştirilen derin öğrenme tabanlı video nesne tespit uygulaması. Video karelerinin analiz edilmesi, nesnelerin Türkçe sınıf etiketleri ve renkli sınırlayıcı kutular ile görselleştirilmesi.


## Proje Hakkında

Bu proje, bilgisayarlı görü (Computer Vision) ve derin öğrenme
(Deep Learning) teknolojileri kullanılarak geliştirilen web
tabanlı bir video nesne tespit uygulamasıdır.

Kullanıcı tarafından yüklenen videonun kareleri analiz edilerek
insan, otomobil, hayvan ve diğer nesneler tespit edilir.

Tespit edilen nesneler renkli sınırlayıcı kutular
(bounding boxes) ve Türkçe sınıf etiketleri ile gösterilir.

## Özellikler

- Video yükleme ve görüntüleme
- Video kareleri üzerinden nesne tespiti
- Renkli bounding box çizimi
- Türkçe nesne sınıf etiketleri
- Video oynatma ve duraklatma
- Güven skoruna göre tahmin filtreleme
- Ayarlanabilir model girdi boyutu
- WebGPU desteği
- WASM (CPU) alternatif çalışma ortamı
- Tarayıcı üzerinde model çıkarımı (Inference)

## Kullanılan Model

- GELAN-C
- Hugging Face: Xenova/gelan-c_all

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript
- HTML Canvas API
- Hugging Face
- Transformers.js
- WebGPU
- WebAssembly (WASM)
- Computer Vision
- Deep Learning

## Kurulum ve Çalıştırma

Bilgisayarınızda Node.js ve npm kurulu olmalıdır.

Proje klasöründe terminali açarak aşağıdaki komutu çalıştırın:

```bash
npx live-server
```



## Kullanım

1. Uygulamayı başlatın.
2. Modelin yüklenmesini bekleyin.
3. Bir video dosyası seçin.
4. Video üzerindeki nesne tespit sonuçlarını inceleyin.

## Projenin Amacı

Derin öğrenme modellerinin video işleme süreçlerine
entegrasyonu, video karelerinin analiz edilmesi ve nesne
tespit sonuçlarının web ortamında görselleştirilmesi.

## Proje Demosu

https://github.com/user-attachments/assets/3704194f-a0e7-423e-976e-90cf0192e386

**Katkı Sağlayanlar:**

- [Muhammet Öztürk](https://github.com/MuhammetOzturk)
- [Selin Bıçakçı](https://github.com/selinb75)
- [Semih Altınay](https://github.com/semihaltinay)
- [Halil İbrahim Soydan](https://github.com/ibrahimhalilsoydan)
- [Yusuf Koç](https://github.com/YusufKOC2022)
- [Ali Cansu](https://github.com/)
- [Rümeysa Aydın](https://github.com/)



