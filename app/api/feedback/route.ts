import { desc, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { feedback } from "../../../db/schema";

const roles = new Set(["Comprador", "Fornecedor", "Parceiro", "Outro"]);

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function GET() {
  try {
    const rows = await getDb()
      .select({
        id: feedback.id,
        name: feedback.name,
        company: feedback.company,
        role: feedback.role,
        rating: feedback.rating,
        message: feedback.message,
      })
      .from(feedback)
      .where(eq(feedback.approved, true))
      .orderBy(desc(feedback.createdAt), desc(feedback.id))
      .limit(6);

    const average = rows.length
      ? rows.reduce((total, item) => total + item.rating, 0) / rows.length
      : 0;

    return Response.json({ feedback: rows, average });
  } catch {
    return Response.json({ feedback: [], average: 0 }, { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;
    const name = clean(payload.name, 80);
    const company = clean(payload.company, 120);
    const role = clean(payload.role, 30);
    const message = clean(payload.message, 700);
    const rating = Number(payload.rating);
    const consent = payload.consent === true;
    const website = clean(payload.website, 100);

    if (website) return Response.json({ ok: true }, { status: 201 });
    if (!name || !company || !roles.has(role) || !message) {
      return Response.json({ error: "Preencha todos os campos obrigatórios." }, { status: 400 });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json({ error: "Seleccione uma classificação entre 1 e 5." }, { status: 400 });
    }
    if (!consent) {
      return Response.json({ error: "É necessário autorizar a análise do feedback." }, { status: 400 });
    }

    await getDb().insert(feedback).values({ name, company, role, rating, message });
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    return Response.json({ error: "Não foi possível guardar o feedback. Tente novamente." }, { status: 500 });
  }
}
