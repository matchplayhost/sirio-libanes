import app from './app'

const PORT = Number(process.env.PORT) || 3333

app.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`)
  console.log(`[server] env: ${process.env.NODE_ENV || 'development'}`)
})
