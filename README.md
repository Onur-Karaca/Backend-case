# TaskFlow — REST API

TaskFlow, Node.js ve Express kullanılarak geliştirilmiş bir görev yönetim servisidir. Görev oluşturma, listeleme, güncelleme, tamamlama ve silme işlemlerini destekler.

## Kullanılan Teknolojiler

- Node.js LTS
- Express.js
- JavaScript ES6
- Open-Meteo API
- Node.js Test Runner
- Git ve GitHub

## Kurulum ve Çalıştırma

```bash
npm ci
npm start
```

Uygulama varsayılan olarak http://localhost:3000 adresinde çalışır.

## Ortam Değişkenleri

Örnek ortam ayarları `.env.example` dosyasında bulunmaktadır.

- PORT: Sunucunun port numarası.
- GEOCODING_API_URL: Şehir koordinatlarını getiren API adresi.
- WEATHER_API_URL: Hava durumu bilgilerini getiren API adresi.

PowerShell üzerinden port değiştirmek için:

```powershell
$env:PORT = "3001"
npm start
```

Gerçek `.env` dosyası güvenlik nedeniyle GitHub'a gönderilmez.

## API Endpoint'leri

| Metot | Endpoint | Açıklama |
|---|---|---|
| POST | /api/v1/tasks | Görev oluşturma |
| GET | /api/v1/tasks | Görevleri listeleme |
| GET | /api/v1/tasks/:id | ID ile görev getirme |
| PATCH | /api/v1/tasks/:id | Görev güncelleme |
| PATCH | /api/v1/tasks/:id/complete | Görev tamamlama |
| DELETE | /api/v1/tasks/:id | Görev silme |

## Örnek API İstekleri

Aşağıdaki komutlar Git Bash terminalinde çalıştırılabilir. Uygulama 3001 portunda başlatılmışsa adreslerdeki port numarası değiştirilmelidir.

### Görev Oluşturma

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
-H "Content-Type: application/json" \
-d '{"title":"Backend testi","description":"API testi","priority":"high","city":"Istanbul"}'
```

### Görevleri Listeleme

```bash
curl http://localhost:3000/api/v1/tasks
```

### Filtreleme

```bash
curl "http://localhost:3000/api/v1/tasks?status=pending&priority=high"
```

### ID ile Görev Getirme

```bash
curl http://localhost:3000/api/v1/tasks/1
```

### Görev Güncelleme

```bash
curl -X PATCH http://localhost:3000/api/v1/tasks/1 \
-H "Content-Type: application/json" \
-d '{"priority":"medium"}'
```

### Görev Tamamlama

```bash
curl -X PATCH http://localhost:3000/api/v1/tasks/1/complete
```

### Görev Silme

```bash
curl -X DELETE http://localhost:3000/api/v1/tasks/1
```

ID içeren örneklerde mevcut bir görevin ID değeri kullanılmalıdır.

## Proje Mimarisi

```text
backend-case/
├── public/
├── src/
│   ├── controller/
│   ├── middlewares/
│   ├── notifiers/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   └── app.js
├── test/
│   ├── errorHandler.test.js
│   └── taskService.test.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

Express, HTTP isteklerini ve middleware yönetimini kolaylaştırdığı için tercih edilmiştir. Routes katmanı istekleri ilgili Controller fonksiyonlarına yönlendirir. Controller, HTTP isteklerini karşılar ve uygun cevapları döndürür. Service katmanı iş kurallarını yönetir. Repository katmanı class yapısı kullanarak görevleri bellekte saklar ve veri erişim işlemlerini diğer katmanlardan ayırır.

## Bildirim Sistemi

Görev tamamlandığında LogNotifier ve EmailNotifier sınıfları çalıştırılır. Her iki sınıf da notify metoduna sahiptir. Service katmanındaki notifiers dizisi üzerinden bildirim kanalları çağrılır. Yeni bir bildirim kanalı eklemek için ilgili sınıfın oluşturulması ve notifiers dizisine eklenmesi yeterlidir. Bu yapı mevcut iş mantığında büyük değişiklikler yapılmadan sistemin genişletilmesini sağlar.

## Weather API Entegrasyonu

Görev oluşturulurken Open-Meteo API üzerinden şehir koordinatları ve güncel sıcaklık bilgisi alınır. Sıcaklık, görevin weather alanına Celsius cinsinden kaydedilir.

Hava durumu bilgisi alınamadığında görev oluşturma işlemi devam eder ve weather alanı null olarak kaydedilir.

## Hata Yönetimi

| HTTP Kodu | Açıklama |
|---|---|
| 200 | Başarılı işlem |
| 201 | Görev oluşturuldu |
| 204 | Görev silindi |
| 400 | Geçersiz istek veya veri |
| 404 | Görev bulunamadı |
| 413 | İstek gövdesi çok büyük |
| 415 | Desteklenmeyen kodlama |
| 500 | Beklenmeyen sunucu hatası |

Hata cevapları tutarlı bir JSON formatında döndürülür.

## Otomatik Testler

```bash
npm test
```

Test senaryoları:

- Geçersiz priority değerinin reddedilmesi.
- Weather API bağlantı hatasında görevin oluşturulması.
- Geçersiz filtre değerinin reddedilmesi.
- Beklenmeyen hatalarda Error Handler tarafından 500 cevabı oluşturulması.

Son yerel test sonucu: 4 başarılı, 0 başarısız.

## Gelecekte Yapılabilecek Geliştirmeler

- Veritabanı entegrasyonu.
- Kullanıcı kimlik doğrulama ve yetkilendirme.
- Slack bildirim kanalı.
- Sayfalama desteği.
- Daha kapsamlı API entegrasyon testleri.

## Not

Görevler bellek içerisinde saklanmaktadır. Sunucu yeniden başlatıldığında kayıtlı görevler sıfırlanır.