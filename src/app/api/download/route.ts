import { promises as fs } from 'fs'
import { join } from 'path'

export async function GET() {
  const filePath = '/home/z/my-project/upload/arado 2 facas.pdf'

  try {
    const fileBuffer = await fs.readFile(filePath)

    return new Response(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="arado-2-facas.pdf"',
        'Content-Length': fileBuffer.length.toString(),
      },
    })
  } catch (error) {
    return new Response('File not found', { status: 404 })
  }
}
