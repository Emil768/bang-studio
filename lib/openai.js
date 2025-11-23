import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.EMERGENT_LLM_KEY,
  baseURL: 'https://api.openai.com/v1', // Use OpenAI's API endpoint
})

export default openai
