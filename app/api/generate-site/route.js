import { NextResponse } from 'next/server'
import openai from '@/lib/openai'

export async function POST(request) {
  try {
    const { siteType, description } = await request.json()
    
    if (!siteType || !description) {
      return NextResponse.json(
        { error: 'Тип сайта и описание обязательны' },
        { status: 400 }
      )
    }

    // ВРЕМЕННО: Используем демо-версию пока настраивается API
    // В продакшене это будет заменено на реальный вызов AI
    const demoHtml = `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${siteType} - ${description.substring(0, 50)}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }
        
        header {
            text-align: center;
            padding: 3rem 0;
            color: white;
        }
        
        h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
            animation: fadeInDown 1s ease-out;
        }
        
        .subtitle {
            font-size: 1.2rem;
            opacity: 0.9;
            animation: fadeInUp 1s ease-out;
        }
        
        main {
            background: white;
            border-radius: 20px;
            padding: 3rem;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: fadeIn 1.2s ease-out;
        }
        
        .section {
            margin: 2rem 0;
        }
        
        .section h2 {
            color: #667eea;
            margin-bottom: 1rem;
            font-size: 2rem;
        }
        
        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
        }
        
        .feature-card {
            padding: 2rem;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            border-radius: 15px;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
        }
        
        .feature-card h3 {
            color: #667eea;
            margin-bottom: 0.5rem;
        }
        
        .cta-button {
            display: inline-block;
            padding: 1rem 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: bold;
            margin-top: 2rem;
            transition: all 0.3s ease;
        }
        
        .cta-button:hover {
            transform: scale(1.05);
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        
        footer {
            text-align: center;
            padding: 2rem;
            color: white;
            margin-top: 2rem;
        }
        
        @keyframes fadeInDown {
            from {
                opacity: 0;
                transform: translateY(-30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
        
        @media (max-width: 768px) {
            h1 {
                font-size: 2rem;
            }
            
            main {
                padding: 2rem 1.5rem;
            }
            
            .features {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>🚀 ${siteType}</h1>
            <p class="subtitle">${description}</p>
        </header>
        
        <main>
            <div class="section">
                <h2>О проекте</h2>
                <p>${description}</p>
            </div>
            
            <div class="section">
                <h2>Наши преимущества</h2>
                <div class="features">
                    <div class="feature-card">
                        <h3>⚡ Быстро</h3>
                        <p>Современные технологии для максимальной производительности</p>
                    </div>
                    <div class="feature-card">
                        <h3>🎨 Красиво</h3>
                        <p>Минималистичный дизайн, который привлекает внимание</p>
                    </div>
                    <div class="feature-card">
                        <h3>📱 Адаптивно</h3>
                        <p>Отлично работает на всех устройствах и экранах</p>
                    </div>
                </div>
            </div>
            
            <div class="section" style="text-align: center;">
                <h2>Готовы начать?</h2>
                <p>Свяжитесь с нами и мы воплотим вашу идею в жизнь!</p>
                <a href="#contact" class="cta-button">Связаться с нами</a>
            </div>
        </main>
        
        <footer>
            <p>© 2025 ${siteType}. Создано с ❤️ командой Bang Studio</p>
        </footer>
    </div>
</body>
</html>`

    return NextResponse.json({
      html: demoHtml,
      usage: { prompt_tokens: 100, completion_tokens: 500, total_tokens: 600 },
      demo: true // Флаг что это демо-версия
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: error.message || 'Ошибка при генерации сайта' },
      { status: 500 }
    )
  }
}
