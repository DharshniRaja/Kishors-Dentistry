import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.argv.includes('--production')
const port = Number(process.env.PORT) || 3000
const host = process.env.HOST || '0.0.0.0'
const distDirectory = path.join(projectRoot, 'dist')
const basePath = '/Kishors-Dentistry'

function loadEnvFile(fileName) {
  const filePath = path.join(projectRoot, fileName)
  if (!fs.existsSync(filePath)) return

  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmedLine = line.trim()
    if (!trimmedLine || trimmedLine.startsWith('#')) continue

    const separatorIndex = trimmedLine.indexOf('=')
    if (separatorIndex < 1) continue

    const key = trimmedLine.slice(0, separatorIndex).trim()
    let value = trimmedLine.slice(separatorIndex + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    if (!(key in process.env)) {
      process.env[key] = value
    }
  }
}

loadEnvFile('.env')
loadEnvFile('.env.local')

const SYSTEM_PROMPT = `You are the dental assistant for Dr. Kishor's Dentistry.

Use only the following verified website information:
- Clinic locations: Bengaluru, Chennai, Coimbatore, and Tiruppur.
- Bengaluru address: 1st Floor, No.36, TVS Signal, above Titan World, 6th Block, Koramangala, Bengaluru, Karnataka 560034.
- Chennai address: BMS Complex, Plot No 9, near Harleys Rd, opposite Buhari Hotel, Kilpauk, Chennai, Tamil Nadu – 600010.
- Coimbatore address: Third Floor, LTL Building, Avinashi Rd, near LTL Building, Peelamedu West, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641004.
- Tiruppur address: No-541, 543/338-34, 1st floor, Aadhaar Hospital, Opp to KR Bakes, Puspha Theatre Bus stop, Tiruppur – 641602.
- Clinic phones: Bengaluru 9994840000; Chennai 8122222733; Coimbatore 8122722733; Tiruppur 9361135459.
- Email: drkishorsdentistry@gmail.com.
- Opening hours: 09:30 AM to 8:00 PM, including Sunday.
- Listed services: Invisalign aligners, dental braces, dental implants, kids dentistry, root canal treatment, dental crowns, tooth decay treatment, tooth extraction, and wisdom tooth removal.
- Appointment requests can be made through the Contact page or by calling a clinic. The clinic must confirm availability.

Rules:
- Answer concisely and professionally.
- Never invent prices, doctors, staff, treatment outcomes, appointment availability, or unlisted services.
- Never diagnose a condition or prescribe treatment.
- For pain, swelling, bleeding, injury, or any medical concern, recommend contacting the nearest clinic for personalized advice.
- If information is not in the verified list, say that it cannot be verified from the website and recommend contacting the clinic.
- Do not claim that an appointment is confirmed.`

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end(JSON.stringify(payload))
}

function sendNotFound(response) {
  response.writeHead(404, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end('Not Found')
}

async function readRequestBody(request) {
  let body = ''

  for await (const chunk of request) {
    body += chunk
    if (body.length > 20000) {
      const error = new Error('Request body is too large.')
      error.statusCode = 413
      throw error
    }
  }

  return body
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 12) {
    return false
  }

  return messages.every((message) => {
    if (!message || typeof message !== 'object') return false

    const { role, content } = message
    return (
      (role === 'user' || role === 'assistant') &&
      typeof content === 'string' &&
      content.trim().length > 0 &&
      content.length <= 4000
    )
  })
}

async function handleChatApi(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    sendJson(response, 405, {
      error: 'METHOD_NOT_ALLOWED',
      message: 'Only POST requests are supported.',
    })
    return
  }

  try {
    const body = await readRequestBody(request)
    let parsedBody

    try {
      parsedBody = JSON.parse(body)
    } catch {
      sendJson(response, 400, {
        error: 'INVALID_JSON',
        message: 'The request must contain valid JSON.',
      })
      return
    }

    if (!validateMessages(parsedBody.messages)) {
      sendJson(response, 400, {
        error: 'INVALID_MESSAGES',
        message: 'The message history is invalid.',
      })
      return
    }

    const apiKey = process.env.AI_API_KEY?.trim()
    if (!apiKey) {
      sendJson(response, 503, {
        error: 'AI_NOT_CONFIGURED',
        message:
          'AI chat is not configured. Add AI_API_KEY to the server environment, or contact the clinic directly.',
      })
      return
    }

    const apiUrl =
      process.env.AI_API_URL?.trim() ||
      'https://api.openai.com/v1/chat/completions'
    const model = process.env.AI_MODEL?.trim() || 'gpt-4o-mini'
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 25000)

    let providerResponse
    try {
      providerResponse = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...parsedBody.messages,
          ],
          temperature: 0.2,
          max_tokens: 500,
        }),
        signal: controller.signal,
      })
    } finally {
      clearTimeout(timeoutId)
    }

    let providerData
    try {
      providerData = await providerResponse.json()
    } catch {
      providerData = {}
    }

    if (!providerResponse.ok) {
      sendJson(response, 502, {
        error: 'AI_PROVIDER_ERROR',
        message:
          'The AI provider is unavailable right now. Please try again or contact the clinic directly.',
      })
      return
    }

    const assistantMessage =
      providerData?.choices?.[0]?.message?.content?.trim()

    if (!assistantMessage) {
      sendJson(response, 502, {
        error: 'AI_EMPTY_RESPONSE',
        message:
          'The AI provider returned an empty response. Please try again or contact the clinic directly.',
      })
      return
    }

    sendJson(response, 200, { message: assistantMessage })
  } catch (error) {
    if (error.name === 'AbortError') {
      sendJson(response, 504, {
        error: 'AI_TIMEOUT',
        message:
          'The AI response timed out. Please try again or contact the clinic directly.',
      })
      return
    }

    sendJson(response, error.statusCode || 500, {
      error: 'CHAT_REQUEST_FAILED',
      message:
        error.statusCode === 413
          ? 'The request is too large.'
          : 'The chat service encountered an error. Please contact the clinic directly.',
    })
  }
}

function serveProductionFile(request, response) {
  const url = new URL(request.url, 'http://localhost')
  let requestedPath

  try {
    requestedPath = decodeURIComponent(url.pathname)
  } catch {
    sendJson(response, 400, {
      error: 'INVALID_URL',
      message: 'The URL is invalid.',
    })
    return
  }

  if (requestedPath === basePath) {
    requestedPath = '/'
  } else if (requestedPath.startsWith(`${basePath}/`)) {
    requestedPath = requestedPath.slice(basePath.length)
  }

  const relativePath = requestedPath === '/' ? 'index.html' : requestedPath.slice(1)
  let filePath = path.resolve(distDirectory, relativePath)
  const distPrefix = `${distDirectory}${path.sep}`

  if (!filePath.startsWith(distPrefix) && filePath !== distDirectory) {
    sendJson(response, 403, {
      error: 'FORBIDDEN',
      message: 'The requested path is not allowed.',
    })
    return
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    if (path.extname(requestedPath)) {
      sendNotFound(response)
      return
    }

    filePath = path.join(distDirectory, 'index.html')
  }

  const extension = path.extname(filePath).toLowerCase()
  response.writeHead(200, {
    'Content-Type': mimeTypes[extension] || 'application/octet-stream',
  })
  fs.createReadStream(filePath).pipe(response)
}

let vite
const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname

  if (pathname === '/api/chat') {
    await handleChatApi(request, response)
    return
  }

  if (isProduction) {
    serveProductionFile(request, response)
    return
  }

  vite.middlewares(request, response)
})

if (!isProduction) {
  const { createServer: createViteServer } = await import('vite')
  vite = await createViteServer({
    root: projectRoot,
    appType: 'spa',
    server: {
      middlewareMode: true,
      hmr: { server },
    },
  })
}

server.listen(port, host, () => {
  console.log(
    `Dr. Kishor’s Dentistry server running at http://${host}:${port}` +
      (isProduction ? ' (production)' : ' (development)'),
  )
})
