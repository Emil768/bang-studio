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

    const systemPrompt = `Ты - эксперт по созданию современных веб-сайтов. Создай полноценный HTML файл с встроенным CSS и JavaScript для ${siteType}.

Требования:
- Используй современный, минималистичный дизайн
- Весь код должен быть в одном HTML файле
- CSS должен быть в теге <style> внутри <head>
- JavaScript (если нужен) в теге <script> перед закрывающим </body>
- Адаптивный дизайн (mobile-first)
- Используй красивые градиенты и современную типографику
- Добавь hover эффекты и плавные переходы
- Код должен быть готов к использованию, без плейсхолдеров

Верни ТОЛЬКО код HTML, без markdown разметки, без комментариев типа "вот код", просто чистый HTML.`

    const userPrompt = `Создай ${siteType} со следующим описанием: ${description}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 4000,
    })

    let htmlCode = completion.choices[0].message.content
    
    // Очистка от markdown разметки если есть
    htmlCode = htmlCode.replace(/```html\n?/g, '').replace(/```\n?/g, '').trim()

    return NextResponse.json({
      html: htmlCode,
      usage: completion.usage,
    })
  } catch (error) {
    console.error('OpenAI API error:', error)
    return NextResponse.json(
      { error: error.message || 'Ошибка при генерации сайта' },
      { status: 500 }
    )
  }
}
