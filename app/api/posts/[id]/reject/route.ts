import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const postId = params.id

    // Conectar con tu backend
    // await fetch(`https://tu-backend-api.com/api/posts/${postId}/reject`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.API_TOKEN}`
    //   }
    // })

    return NextResponse.json({
      success: true,
      message: "Post rechazado",
      postId,
    })
  } catch (error) {
    return NextResponse.json({ error: "Error al rechazar el post" }, { status: 500 })
  }
}
