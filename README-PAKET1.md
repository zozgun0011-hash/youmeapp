# YouMeApp — Paket 1

Bu arşiv, Expo'nun `tabs` TypeScript şablonuyla oluşturulmuş projeye uygulanacak YouMeApp başlangıç dosyalarını içerir.

## 1. Yeni projeyi oluştur

Codespaces terminalinde:

```bash
npx create-expo-app@latest youmeapp --template tabs
cd youmeapp
```

## 2. Bu arşivdeki dosyaları proje köküne çıkar

Arşiv içindeki `src/` klasörünü projenin `src/` klasörüyle birleştir/üzerine yaz. `app.json` dosyasını da proje kökündeki `app.json` ile değiştir.

## 3. İkon paketini kur

```bash
npx expo install @expo/vector-icons
```

Expo Router şablonu Safe Area Context'i getirmediyse:

```bash
npx expo install react-native-safe-area-context
```

## 4. Kontrol ve çalıştırma

```bash
npx expo install --check
npx tsc --noEmit
npx expo start --web --host 0.0.0.0
```

Codespaces'te `5173` değil, terminalin bildirdiği Expo web portunu (genellikle 8081) **Public** yap ve aç. Telefon tarayıcısında test et.

Android cihazda Expo Go ile denemek için:

```bash
npx expo start --tunnel
```

Ekrandaki QR kodu Expo Go ile tara. Telefon ve Codespaces arasında bağlantı sorununda web önizlemesiyle devam et.

## Paket 1 sınırı

Bu sürüm tasarım ve navigasyon başlangıç sürümüdür. Sohbet, anonim kimlik, ilan yayınlama, sipariş ve ödeme henüz demo arayüzüdür; gerçek veri kaydetmez. Gerçek ödeme entegrasyonu sonraki paketlerde lisanslı ödeme kuruluşu, sunucu tarafı doğrulama, webhook ve sipariş durum kontrolleriyle yapılacaktır.
