# 🌤️ سیستم هواشناسی پیشرفته

یک اپلیکیشن هواشناسی مدرن و حرفه‌ای با Next.js، TypeScript، Prisma و Tailwind CSS که بر اساس اصول **SOLID** و **Clean Code** طراحی شده است.

## 📋 فهرست مطالب

- [ویژگی‌ها](#-ویژگیها)
- [تکنولوژی‌ها](#-تکنولوژیها)
- [نصب و راه‌اندازی](#-نصب-و-راهاندازی)
- [ساختار پروژه](#-ساختار-پروژه)
- [معماری](#-معماری)
- [سیستم جداسازی کاربران](#-سیستم-جداسازی-کاربران)
- [API Documentation](#-api-documentation)
- [کامپوننت‌ها](#-کامپوننتها)
- [Hooks](#-hooks)
- [Services](#-services)
- [نحوه استفاده](#-نحوه-استفاده)
- [توسعه](#-توسعه)

---

## 🎯 ویژگی‌ها

### ویژگی‌های اصلی
- ✅ **نمایش آب و هوای فعلی** - دما، رطوبت، فشار هوا، سرعت باد، دید
- ✅ **پیش‌بینی ساعتی** - پیش‌بینی 7 ساعت آینده
- ✅ **پیش‌بینی هفتگی** - پیش‌بینی 7 روز آینده
- ✅ **جستجوی شهر** - با autocomplete و پیشنهادات هوشمند
- ✅ **تشخیص موقعیت** - GPS و IP-based location detection
- ✅ **علاقه‌مندی‌ها** - ذخیره شهرهای مورد علاقه
- ✅ **تاریخچه** - مشاهده تاریخچه آب و هوا با نمودار
- ✅ **داشبورد** - نمای کلی شهرهای مختلف
- ✅ **تبدیل واحد** - سلسیوس و فارنهایت
- ✅ **انیمیشن‌های زنده** - انیمیشن‌های آب و هوا (باران، برف، ابر، خورشید، ماه)
- ✅ **حالت شب/روز** - تشخیص خودکار و تغییر رنگ‌بندی
- ✅ **ساعت زنده** - نمایش ساعت به صورت real-time
- ✅ **رابط کاربری فارسی** - کاملاً RTL و فارسی
- ✅ **جداسازی کاربران** - هر کاربر/دستگاه داده‌های مجزای خود را دارد

### ویژگی‌های فنی
- 🏗️ **معماری Clean** - بر اساس SOLID principles
- 📦 **Component-Based** - کامپوننت‌های قابل استفاده مجدد
- 🎣 **Custom Hooks** - جداسازی Business Logic
- 🔌 **Service Layer** - مدیریت API calls
- 📘 **TypeScript** - Type Safety کامل
- 🎨 **Tailwind CSS** - استایل‌دهی مدرن
- 💾 **Prisma ORM** - مدیریت دیتابیس
- 🌐 **Open-Meteo API** - داده‌های آب و هوا
- 📱 **Responsive** - سازگار با موبایل و تبلت
- ⚡ **Performance** - بهینه‌سازی شده
- ♿ **Accessible** - دسترسی‌پذیر
- 🔐 **Session Isolation** - جداسازی کامل داده‌های کاربران

---

## 🛠️ تکنولوژی‌ها

### Frontend
- **Next.js 15** - React Framework
- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Chart.js** - نمودارها

### Backend
- **Next.js API Routes** - Backend API
- **Prisma** - ORM
- **SQLite** - Database
- **Open-Meteo API** - Weather Data

### Tools
- **ESLint** - Linting
- **PostCSS** - CSS Processing
- **npm** - Package Manager

---

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها
```bash
Node.js >= 18.0.0
npm >= 9.0.0
```

### مراحل نصب

#### 1. کلون کردن پروژه
```bash
git clone <repository-url>
cd weather-app
```

#### 2. نصب Dependencies
```bash
npm install
```

#### 3. تنظیم Environment Variables
فایل `.env` را ایجاد کنید:
```env
DATABASE_URL="file:./dev.db"
```

#### 4. راه‌اندازی Database
```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# (اختیاری) مشاهده دیتابیس
npx prisma studio
```

#### 5. اجرای پروژه
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

پروژه روی `http://localhost:3000` اجرا می‌شود.

---

## 📁 ساختار پروژه

```
weather-app/
├── app/                          # Next.js App Router
│   ├── api/                      # Backend API Routes
│   │   ├── cities/              # City APIs
│   │   │   ├── route.ts         # GET /api/cities
│   │   │   └── search/
│   │   │       └── route.ts     # GET /api/cities/search
│   │   ├── favorites/
│   │   │   └── route.ts         # POST /api/favorites
│   │   ├── location/
│   │   │   └── route.ts         # GET /api/location
│   │   └── weather/
│   │       ├── current/
│   │       │   └── route.ts     # GET /api/weather/current
│   │       ├── forecast/
│   │       │   └── route.ts     # GET /api/weather/forecast
│   │       └── history/
│   │           └── route.ts     # GET /api/weather/history
│   ├── dashboard/
│   │   └── page.tsx             # صفحه داشبورد
│   ├── history/
│   │   └── page.tsx             # صفحه تاریخچه
│   ├── layout.tsx               # Root Layout
│   ├── page.tsx                 # صفحه اصلی
│   └── globals.css              # Global Styles
│
├── components/                   # React Components
│   ├── ui/                      # UI Components
│   │   ├── Header.tsx           # هدر صفحه
│   │   ├── SearchBox.tsx        # جعبه جستجو
│   │   ├── EmptyState.tsx       # حالت خالی
│   │   ├── LoadingSpinner.tsx   # لودینگ
│   │   ├── ErrorMessage.tsx     # نمایش خطا
│   │   └── DetectingLocation.tsx # تشخیص موقعیت
│   ├── weather/                 # Weather Components
│   │   ├── WeatherCard.tsx      # کارت آب و هوا
│   │   ├── ForecastHourly.tsx   # پیش‌بینی ساعتی
│   │   └── ForecastWeekly.tsx   # پیش‌بینی هفتگی
│   ├── Sidebar.tsx              # منوی کناری
│   ├── Toast.tsx                # نوتیفیکیشن
│   ├── WeatherAnimation.tsx     # انیمیشن‌های آب و هوا
│   └── WeatherChart.tsx         # نمودار
│
├── hooks/                        # Custom React Hooks
│   ├── useWeather.ts            # مدیریت state آب و هوا
│   ├── useCitySearch.ts         # جستجوی شهر
│   ├── useLocation.ts           # تشخیص موقعیت
│   └── useLiveTime.ts           # ساعت زنده
│
├── services/                     # Business Logic Layer
│   ├── weatherService.ts        # Weather API calls
│   ├── cityService.ts           # City API calls
│   └── locationService.ts       # Location detection
│
├── lib/                          # Utilities & Helpers
│   ├── utils.ts                 # توابع کمکی عمومی
│   ├── temperature.ts           # تبدیل دما
│   ├── types.ts                 # TypeScript Types
│   ├── prisma.ts                # Prisma Client
│   └── weather-open-meteo.ts    # Open-Meteo API
│
├── prisma/                       # Database
│   ├── schema.prisma            # Database Schema
│   └── migrations/              # Database Migrations
│
├── public/                       # Static Files
├── .env                         # Environment Variables
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript Config
├── tailwind.config.ts           # Tailwind Config
└── README.md                    # این فایل
```

---

## 🏗️ معماری

این پروژه بر اساس **Clean Architecture** و اصول **SOLID** طراحی شده است.

### لایه‌های معماری

```
┌─────────────────────────────────────┐
│     Presentation Layer              │
│  (Components, Pages, UI)            │
├─────────────────────────────────────┤
│     Business Logic Layer            │
│  (Hooks, Services)                  │
├─────────────────────────────────────┤
│     Data Layer                      │
│  (API Routes, Database, External)   │
└─────────────────────────────────────┘
```

### 1. Presentation Layer (UI)
**مسئولیت**: نمایش و تعامل با کاربر

**شامل**:
- `app/` - صفحات Next.js
- `components/` - کامپوننت‌های React

**قوانین**:
- فقط UI و نمایش
- هیچ Business Logic ندارند
- از Hooks و Services استفاده می‌کنند
- Props-driven

### 2. Business Logic Layer
**مسئولیت**: منطق برنامه و مدیریت State

**شامل**:
- `hooks/` - Custom React Hooks
- `services/` - API Communication

**قوانین**:
- جدا از UI
- قابل استفاده مجدد
- قابل تست
- Type-safe

### 3. Data Layer
**مسئولیت**: دریافت و ذخیره داده

**شامل**:
- `app/api/` - Backend API Routes
- `lib/prisma.ts` - Database Client
- `lib/weather-open-meteo.ts` - External API

**قوانین**:
- مدیریت دیتابیس
- ارتباط با API های خارجی
- Error Handling
- Data Validation

### اصول SOLID

#### S - Single Responsibility Principle
هر ماژول یک مسئولیت واحد دارد:
```typescript
// ✅ هر کامپوننت یک کار
<Header />      // فقط header
<SearchBox />   // فقط search
<WeatherCard /> // فقط نمایش آب و هوا
```

#### O - Open/Closed Principle
کامپوننت‌ها از طریق props قابل توسعه:
```typescript
<WeatherCard 
  weather={weather}
  tempUnit={tempUnit}
  onToggleFavorite={handleFavorite}
/>
```

#### L - Liskov Substitution Principle
کامپوننت‌های مشابه قابل جایگزینی:
```typescript
<LoadingSpinner />
<EmptyState />
// هر دو همان interface
```

#### I - Interface Segregation Principle
Props فقط چیزهای ضروری:
```typescript
interface HeaderProps {
  currentTime: string;
  tempUnit: TempUnit;
  onMenuClick: () => void;
}
```

#### D - Dependency Inversion Principle
وابستگی به abstractions:
```typescript
// Component → Hook → Service → API
const { weather } = useWeather();
```

---

## 🔐 سیستم جداسازی کاربران

این اپلیکیشن از یک سیستم جداسازی کاربران پیشرفته استفاده می‌کند که به هر کاربر/دستگاه امکان می‌دهد داده‌های مجزای خود را داشته باشد.

### نحوه کار

#### 1. Session ID
- هر کاربر یک `sessionId` منحصر به فرد دریافت می‌کند
- این ID در `localStorage` مرورگر ذخیره می‌شود
- فرمت: `session_{timestamp}_{random}`

#### 2. جداسازی داده‌ها
- تمام داده‌های دیتابیس با `sessionId` فیلتر می‌شوند
- هر session داده‌های کاملاً مجزا دارد
- شهرهای جستجو شده، علاقه‌مندی‌ها، و تاریخچه برای هر session جداست

#### 3. Persistent Storage
- Session ID در localStorage ذخیره می‌شود
- حتی بعد از بستن مرورگر، داده‌ها حفظ می‌شوند
- هر دستگاه/مرورگر session مجزا دارد

### مزایا

✅ **جداسازی کامل**: هر کاربر فقط داده‌های خود را می‌بیند  
✅ **Privacy**: داده‌های کاربران از هم جدا هستند  
✅ **Multi-Device**: هر دستگاه session مجزا دارد  
✅ **Scalable**: قابل توسعه برای authentication واقعی  
✅ **Backward Compatible**: داده‌های قدیمی حفظ می‌شوند

### تست جداسازی

برای تست:
1. برنامه را در یک مرورگر باز کنید
2. چند شهر جستجو کنید
3. برنامه را در مرورگر دیگر (یا Incognito) باز کنید
4. شهرهای متفاوت جستجو کنید
5. هر مرورگر فقط داده‌های خود را نمایش می‌دهد

### پاک کردن Session

برای شروع session جدید:
```javascript
// در Console مرورگر
localStorage.removeItem('weather_session_id');
// سپس صفحه را refresh کنید
```

### اطلاعات بیشتر

برای جزئیات کامل پیاده‌سازی، فایل [SESSION_ISOLATION.md](./SESSION_ISOLATION.md) را مطالعه کنید.

---

## 📡 API Documentation

### Weather APIs

#### دریافت آب و هوای فعلی
```http
GET /api/weather/current?city=Tehran
GET /api/weather/current?lat=35.6892&lon=51.3890
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "cityName": "Tehran",
    "cityNameFa": "تهران",
    "country": "IR",
    "temperature": 25.5,
    "condition": "Clear",
    "description": "آسمان صاف",
    "humidity": 45,
    "pressure": 1013,
    "windSpeed": 3.5,
    "visibility": 10000,
    "sunrise": "2024-01-01T06:30:00Z",
    "sunset": "2024-01-01T17:30:00Z",
    "isFavorite": false,
    "createdAt": "2024-01-01T12:00:00Z"
  }
}
```

#### دریافت پیش‌بینی
```http
GET /api/weather/forecast?city=Tehran
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "cityName": "Tehran",
      "date": "2024-01-01",
      "tempMax": 28,
      "tempMin": 18,
      "condition": "Clear",
      "createdAt": "2024-01-01T12:00:00Z"
    }
  ]
}
```

#### دریافت تاریخچه
```http
GET /api/weather/history?city=Tehran&limit=50
```

### City APIs

#### جستجوی شهر
```http
GET /api/cities/search?q=Teh
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "name": "Tehran",
      "admin1": "Tehran",
      "country": "Iran",
      "latitude": 35.6892,
      "longitude": 51.3890
    }
  ]
}
```

#### لیست شهرها
```http
GET /api/cities
```

### Other APIs

#### تغییر وضعیت علاقه‌مندی
```http
POST /api/favorites
Content-Type: application/json

{
  "cityName": "Tehran"
}
```

#### تشخیص موقعیت
```http
GET /api/location
```

---

## 🧩 کامپوننت‌ها

### UI Components

#### Header
```typescript
<Header
  currentTime="14:30:45"
  tempUnit="C"
  detectingLocation={false}
  onMenuClick={() => {}}
  onTempUnitToggle={() => {}}
  onLocationDetect={() => {}}
/>
```

#### SearchBox
```typescript
<SearchBox
  value={cityInput}
  loading={false}
  suggestions={cities}
  showSuggestions={true}
  onChange={(value) => {}}
  onSubmit={(e) => {}}
  onClear={() => {}}
  onSelectCity={(city) => {}}
  onFocus={() => {}}
/>
```

#### EmptyState
```typescript
<EmptyState
  detectingLocation={false}
  onDetectLocation={() => {}}
/>
```

### Weather Components

#### WeatherCard
```typescript
<WeatherCard
  weather={weatherData}
  isNight={false}
  tempUnit="C"
  onToggleFavorite={() => {}}
/>
```

#### ForecastHourly
```typescript
<ForecastHourly
  forecast={forecastData}
  tempUnit="C"
/>
```

#### ForecastWeekly
```typescript
<ForecastWeekly
  forecast={forecastData}
  tempUnit="C"
/>
```

---

## 🎣 Hooks

### useWeather
مدیریت state و عملیات آب و هوا

```typescript
const {
  weather,           // داده‌های آب و هوای فعلی
  forecast,          // پیش‌بینی
  loading,           // وضعیت لودینگ
  error,             // خطا
  detectingLocation, // تشخیص موقعیت
  setWeather,
  setForecast,
  setLoading,
  setError,
  setDetectingLocation,
  fetchWeather,              // دریافت آب و هوا با نام شهر
  fetchWeatherByCoordinates, // دریافت آب و هوا با مختصات
  fetchForecast,             // دریافت پیش‌بینی
  toggleFavorite,            // تغییر وضعیت علاقه‌مندی
} = useWeather(onSuccess, onError);
```

### useCitySearch
جستجوی شهر با autocomplete

```typescript
const {
  suggestions,       // لیست پیشنهادات
  showSuggestions,   // نمایش/عدم نمایش
  searchCities,      // جستجو
  setShowSuggestions,
  clearSuggestions,  // پاک کردن پیشنهادات
} = useCitySearch();
```

### useLocation
تشخیص موقعیت جغرافیایی

```typescript
const { detectUserLocation } = useLocation();

detectUserLocation(
  (lat, lon) => {}, // موفق - GPS
  (city) => {},     // موفق - IP
  () => {}          // ناموفق
);
```

### useLiveTime
ساعت زنده

```typescript
const currentTime = useLiveTime(); // "۱۴:۳۰:۴۵"
```

---

## 🔌 Services

### weatherService
```typescript
// دریافت آب و هوای فعلی
const weather = await weatherService.getCurrentWeather('Tehran');

// دریافت آب و هوا با مختصات
const weather = await weatherService.getWeatherByCoordinates(35.6892, 51.3890);

// دریافت پیش‌بینی
const forecast = await weatherService.getForecast('Tehran');

// تغییر وضعیت علاقه‌مندی
const result = await weatherService.toggleFavorite('Tehran');
```

### cityService
```typescript
// جستجوی شهر
const cities = await cityService.searchCities('Teh');
```

### locationService
```typescript
// تشخیص موقعیت از IP
const city = await locationService.getLocationByIP();
```

---

## 💡 نحوه استفاده

### جستجوی شهر
1. در صفحه اصلی، نام شهر را تایپ کنید
2. از لیست پیشنهادات انتخاب کنید یا Enter بزنید
3. اطلاعات آب و هوا نمایش داده می‌شود

### تشخیص خودکار موقعیت
1. روی آیکون موقعیت کلیک کنید
2. اجازه دسترسی به موقعیت را بدهید
3. آب و هوای موقعیت فعلی نمایش داده می‌شود

### افزودن به علاقه‌مندی‌ها
1. روی آیکون ستاره کلیک کنید
2. شهر به لیست علاقه‌مندی‌ها اضافه می‌شود
3. در Sidebar قابل مشاهده است

### مشاهده داشبورد
1. از منو به Dashboard بروید
2. تمام شهرهای جستجو شده نمایش داده می‌شوند
3. روی هر کارت کلیک کنید برای جزئیات

### مشاهده تاریخچه
1. از منو به History بروید
2. شهر مورد نظر را انتخاب کنید
3. نمودار و جدول تاریخچه نمایش داده می‌شود

---

## 👨‍💻 توسعه

### اضافه کردن Feature جدید

#### مثال: اضافه کردن UV Index

**1. اضافه کردن به Type**
```typescript
// lib/types.ts
export interface WeatherData {
  // ... existing fields
  uvIndex?: number;
}
```

**2. اضافه کردن به API**
```typescript
// app/api/weather/current/route.ts
const weatherData = {
  // ... existing data
  uvIndex: data.current.uv_index,
};
```

**3. نمایش در UI**
```typescript
// components/weather/WeatherCard.tsx
<div className="text-center">
  <p className="text-sm text-white/70 mb-1">UV Index</p>
  <p className="text-2xl font-bold">{weather.uvIndex}</p>
</div>
```

### ساخت کامپوننت جدید

```typescript
// components/ui/MyComponent.tsx
import { FC } from 'react';

interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export const MyComponent: FC<MyComponentProps> = ({ title, onAction }) => {
  return (
    <div className="p-4 bg-white/10 rounded-xl">
      <h3>{title}</h3>
      <button onClick={onAction}>Action</button>
    </div>
  );
};
```

### ساخت Hook جدید

```typescript
// hooks/useMyHook.ts
import { useState, useEffect } from 'react';

export const useMyHook = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Logic
  }, []);
  
  return { data };
};
```

### ساخت Service جدید

```typescript
// services/myService.ts
class MyService {
  async getData(): Promise<any> {
    const response = await fetch('/api/my-endpoint');
    const result = await response.json();
    
    if (!result.success) {
      throw new Error('Failed');
    }
    
    return result.data;
  }
}

export const myService = new MyService();
```

---

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Type Check
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

---

## 📦 Build & Deploy

### Build
```bash
npm run build
```

### Start Production
```bash
npm start
```

### Deploy
پروژه روی Vercel، Netlify، یا هر پلتفرم Next.js قابل deploy است.

---

## 🤝 مشارکت

1. Fork کنید
2. Branch بسازید (`git checkout -b feature/AmazingFeature`)
3. Commit کنید (`git commit -m 'Add AmazingFeature'`)
4. Push کنید (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

---

## 📝 License

این پروژه تحت لایسنس MIT است.

---

## 👤 نویسنده

توسعه داده شده با ❤️

---

## 🙏 تشکر

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma](https://www.prisma.io/)
- [Open-Meteo](https://open-meteo.com/)
- [Chart.js](https://www.chartjs.org/)

---

**نکته**: این پروژه یک نمونه آموزشی است و برای استفاده در production نیاز به تنظیمات امنیتی و بهینه‌سازی بیشتر دارد.
