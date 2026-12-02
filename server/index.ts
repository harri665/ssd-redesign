// Minimal Express API backend paired with the client via Docker / nginx /api proxy
import express, { type Request, type Response } from 'express'
import cors from 'cors'

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/time', (_req: Request, res: Response) => {
  res.json({ now: Date.now() })
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
