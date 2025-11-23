import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.EMERGENT_LLM_KEY,
  baseURL: 'https://llm.kindo.ai/v1',
})

export default openai
