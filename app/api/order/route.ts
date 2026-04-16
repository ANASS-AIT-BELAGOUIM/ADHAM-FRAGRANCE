import { NextResponse } from "next/server";
import { appendOrderToGoogleSheets } from "@/lib/googleSheets";
import { isValidPhone } from "@/lib/utils";
import { OrderPayload } from "@/types/order";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderPayload;

    const requiredFields = [
      body.fullName,
      body.phone,
      body.city,
      body.address,
      body.totalPrice,
    ];

    if (requiredFields.some((field) => field === undefined || field === "")) {
      return NextResponse.json(
        { error: "Tous les champs obligatoires doivent etre renseignes." },
        { status: 400 },
      );
    }

    if (!isValidPhone(body.phone)) {
      return NextResponse.json(
        { error: "Le numero de telephone est invalide." },
        { status: 400 },
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Ajoutez au moins un parfum a la commande." },
        { status: 400 },
      );
    }

    const invalidItem = body.items.find(
      (item) =>
        !item.perfume ||
        !item.size ||
        item.quantity < 1 ||
        item.unitPrice <= 0 ||
        item.totalPrice <= 0,
    );

    if (invalidItem) {
      return NextResponse.json(
        { error: "Un ou plusieurs parfums de la commande sont invalides." },
        { status: 400 },
      );
    }

    await appendOrderToGoogleSheets({
      ...body,
      status: "Nouvelle",
    });

    return NextResponse.json({
      success: true,
      message: "Commande enregistree avec succes.",
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Impossible de traiter la commande.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
