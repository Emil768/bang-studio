export const metadata = {
  title: 'Bang Studio - Разработка сайтов под ключ | Создание сайтов по всей России',
  description: 'Bang Studio - профессиональная веб-студия по созданию сайтов. Разработка лендингов, интернет-магазинов, корпоративных сайтов и веб-приложений под ключ. Работаем по всей России.',
  keywords: 'разработка сайтов, создание сайтов, заказать сайт, веб-студия, разработка под ключ, создание интернет-магазина, разработка лендинга, веб-разработка, Bang Studio',
  authors: [{ name: 'Bang Studio' }],
  openGraph: {
    title: 'Bang Studio - Разработка сайтов под ключ',
    description: 'Профессиональная разработка сайтов любой сложности. Создаём решения, которые работают.',
    type: 'website',
    locale: 'ru_RU',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Bang Studio",
    "description": "Профессиональная веб-студия по созданию сайтов",
    "url": "https://bangstudio.ru",
    "logo": "https://bangstudio.ru/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "availableLanguage": "Russian"
    },
    "sameAs": [
      "https://t.me/bangstudio"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "RU"
    },
    "areaServed": "RU",
    "serviceType": [
      "Разработка сайтов",
      "Создание лендингов",
      "Интернет-магазины",
      "Корпоративные сайты",
      "Веб-приложения"
    ]
  }

  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: 'Inter, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
