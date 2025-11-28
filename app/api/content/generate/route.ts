import { type NextRequest, NextResponse } from "next/server"

// Este endpoint se conecta con tu backend Python/FastAPI o Node.js
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, platform } = body

    // Aquí conectas con tu backend real
    // const response = await fetch('https://tu-backend-api.com/api/generate', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${process.env.API_TOKEN}`
    //   },
    //   body: JSON.stringify({ prompt, platform })
    // })
    //
    // const data = await response.json()
    // return NextResponse.json(data)

    // Respuesta simulada para desarrollo
    return NextResponse.json({
      success: true,
      data: {
        text: `Contenido generado para ${platform}: ${prompt}`,
        imageUrl: "/ai-generated-content.png",
        hashtags: ["#Marketing", "#IA", "#Contenido"],
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Error al generar contenido" }, { status: 500 })
  }
}
