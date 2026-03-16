// TODO: Set DEEPL_API_KEY or GOOGLE_TRANSLATE_API_KEY in .env.local

export async function translateToKorean(text: string): Promise<string> {
  const apiKey = process.env.DEEPL_API_KEY ?? process.env.GOOGLE_TRANSLATE_API_KEY

  if (!apiKey) {
    console.warn('[translate] API key not configured — returning original text')
    return text
  }

  // DeepL Free API
  if (process.env.DEEPL_API_KEY) {
    const res = await fetch('https://api-free.deepl.com/v2/translate', {
      method: 'POST',
      headers: {
        Authorization: `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: [text], target_lang: 'KO' }),
    })
    const data = await res.json()
    return data.translations?.[0]?.text ?? text
  }

  // Google Translate v2
  const res = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: text, target: 'ko' }),
    }
  )
  const data = await res.json()
  return data.data?.translations?.[0]?.translatedText ?? text
}

export async function translateArticleFields<
  T extends { title?: string; summary?: string },
>(article: T): Promise<T & { titleKo?: string; summaryKo?: string }> {
  const [titleKo, summaryKo] = await Promise.all([
    article.title ? translateToKorean(article.title) : Promise.resolve(undefined),
    article.summary ? translateToKorean(article.summary) : Promise.resolve(undefined),
  ])
  return { ...article, titleKo, summaryKo }
}
