# 🚀 Руководство по развёртыванию Bang Studio

## Предварительные требования

- Node.js 18+ 
- yarn или npm
- Домен (например, bangstudio.ru)

## Локальная разработка

1. Установка зависимостей:
```bash
yarn install
# или
npm install
```

2. Запуск dev-сервера:
```bash
yarn dev
# или
npm run dev
```

3. Открыть в браузере: http://localhost:3000

## Сборка для продакшена

1. Создать production build:
```bash
yarn build
# или
npm run build
```

2. Запустить production сервер:
```bash
yarn start
# или
npm start
```

## Развёртывание на Vercel (рекомендуется)

1. Установить Vercel CLI:
```bash
npm i -g vercel
```

2. Залогиниться:
```bash
vercel login
```

3. Развернуть проект:
```bash
vercel
```

4. Для production деплоя:
```bash
vercel --prod
```

### Настройка домена в Vercel:
1. Перейти в проект на vercel.com
2. Settings → Domains
3. Добавить ваш домен (bangstudio.ru)
4. Настроить DNS записи у регистратора домена

## Развёртывание на других платформах

### Netlify
1. Подключить GitHub репозиторий
2. Build command: `npm run build` или `yarn build`
3. Publish directory: `.next`

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build
EXPOSE 3000
CMD ["yarn", "start"]
```

Сборка и запуск:
```bash
docker build -t bangstudio .
docker run -p 3000:3000 bangstudio
```

### VPS (Ubuntu/Debian)

1. Установить Node.js и PM2:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

2. Клонировать проект:
```bash
git clone <your-repo>
cd bangstudio
yarn install
yarn build
```

3. Запустить с PM2:
```bash
pm2 start npm --name "bangstudio" -- start
pm2 save
pm2 startup
```

4. Настроить Nginx:
```nginx
server {
    listen 80;
    server_name bangstudio.ru www.bangstudio.ru;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

5. Получить SSL сертификат:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d bangstudio.ru -d www.bangstudio.ru
```

## Обновление после внедрения

### Важно! После развёртывания необходимо обновить:

1. **В файле `/app/app/layout.js`:**
   - Заменить URL в structured data с `https://bangstudio.ru` на ваш реальный домен
   - Обновить logo URL при наличии реального логотипа

2. **В файле `/app/app/sitemap.js`:**
   - Заменить baseUrl с `https://bangstudio.ru` на ваш реальный домен

3. **В файле `/app/public/robots.txt`:**
   - Обновить Sitemap URL на ваш реальный домен

4. **В `/app/app/page.js`:**
   - Обновить ссылку на Telegram на реальную (@bangstudio → ваш канал)

## SEO после развёртывания

1. **Google Search Console:**
   - Добавить и подтвердить сайт
   - Отправить sitemap.xml
   - Проверить индексацию

2. **Яндекс.Вебмастер:**
   - Добавить сайт
   - Подтвердить права
   - Отправить sitemap.xml

3. **Google Analytics:**
   - Создать счётчик
   - Добавить код отслеживания в layout.js

4. **Яндекс.Метрика:**
   - Создать счётчик
   - Добавить код в layout.js

## Мониторинг и поддержка

### PM2 команды (для VPS):
```bash
pm2 status                # Статус приложений
pm2 logs bangstudio       # Логи
pm2 restart bangstudio    # Перезапуск
pm2 stop bangstudio       # Остановка
```

### Проверка работоспособности:
- Основной сайт: https://bangstudio.ru
- Sitemap: https://bangstudio.ru/sitemap.xml
- Robots: https://bangstudio.ru/robots.txt

## Резервное копирование

Рекомендуется регулярно создавать бэкапы:
1. Код проекта (через Git)
2. Переменные окружения (.env)
3. Конфигурация сервера

## Поддержка

При возникновении проблем:
1. Проверить логи сервера
2. Проверить DNS настройки
3. Проверить SSL сертификат
4. Проверить версию Node.js

---

Разработано с ❤️ для Bang Studio
