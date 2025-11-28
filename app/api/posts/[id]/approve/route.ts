import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const postId = params.id

    // Conectar con tu backend
    // await fetch(`https://tu-backend-api.com/api/posts/${postId}/approve`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.API_TOKEN}`
    //   }
    // })

    return NextResponse.json({
      success: true,
      message: "Post aprobado exitosamente",
      postId,
    })
  } catch (error) {
    return NextResponse.json({ error: "Error al aprobar el post" }, { status: 500 })
  }
}
