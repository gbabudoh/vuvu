import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Your Prisma client instance

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // Get user coordinates and the specific product they are looking for
  const lat = parseFloat(searchParams.get("lat") || "0");
  const lng = parseFloat(searchParams.get("lng") || "0");
  const productId = searchParams.get("productId");

  if (!lat || !lng) {
    return NextResponse.json(
      { error: "Location coordinates required" },
      { status: 400 }
    );
  }

  try {
    /**
     * We use a Raw Query here because standard Prisma doesn't support
     * the Haversine formula (distance calculation) natively in its ORM layer.
     * This calculates distance in kilometers.
     */
    const nearbyResellers = await prisma.$queryRaw`
      SELECT 
        r.id, 
        r."businessName", 
        r.address, 
        r.latitude, 
        r.longitude,
        rs.quantity as "stockLevel",
        (6371 * acos(
          cos(radians(${lat})) * cos(radians(r.latitude)) * cos(radians(r.longitude) - radians(${lng})) + 
          sin(radians(${lat})) * sin(radians(r.latitude))
        )) AS distance
      FROM "Reseller" r
      JOIN "ResellerStock" rs ON r.id = rs."resellerId"
      WHERE rs."productId" = ${productId} AND rs.quantity > 0
      ORDER BY distance ASC
      LIMIT 5;
    `;

    return NextResponse.json(nearbyResellers);
  } catch (error) {
    console.error("Reseller Fetch Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch nearby resellers" },
      { status: 500 }
    );
  }
}
