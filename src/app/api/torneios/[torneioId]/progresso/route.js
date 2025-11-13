import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request, { params }) {
  try {
    const { torneioId } = params;

    // Aqui você pode adicionar a lógica para buscar o progresso do torneio
    return NextResponse.json({ message: "Endpoint em desenvolvimento" });
  } catch (error) {
    console.error("Erro ao buscar progresso do torneio:", error);
    return NextResponse.json(
      { message: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
