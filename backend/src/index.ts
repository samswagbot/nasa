import Fastify from "fastify";
import "dotenv/config";

const fastify = Fastify({ logger: true });

/**
 * Simple in-memory cache
 * - Keyed by date (YYYY-MM-DD)
 * - Stores the final API response
 * - Entries expire after a short TTL
 */
const TTL_MS = 5 * 60 * 1000; // 5 minutes
const cache = new Map<string, { expiresAt: number; value: unknown }>();

/**
 * GET /api/neo
 * Returns near-Earth objects for a given date
 */
fastify.get("/api/neo", async (request, reply) => {
  // Read query param
  const { date } = request.query as { date?: string };

  // Validate input
  if (!date) {
    return reply
      .code(400)
      .send({ error: "Missing required query param: date" });
  }

  // Check cache first
  const cached = cache.get(date);
  if (cached && cached.expiresAt > Date.now()) {
    reply.header("X-Cache", "HIT");
    return cached.value;
  }

  reply.header("X-Cache", "MISS");
console.log("NASA_API_KEY:", process.env.NASA_API_KEY);
  // Build NASA API request
  const apiKey = process.env.NASA_API_KEY ?? "DEMO_KEY";
  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${date}&end_date=${date}&api_key=${apiKey}`;

  // Call NASA API
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    return reply.code(502).send({
      error: "NASA API error",
      details: text,
    });
  }

  const data = await res.json();

  /**
   * Normalize NASA's deeply nested response into
   * a flat, UI-friendly shape
   */
  const objects = (data.near_earth_objects?.[date] ?? []).map((neo: any) => {
    const close = neo.close_approach_data?.[0];

    return {
      name: neo.name,

      // Average of min/max estimated diameter (meters)
      size_meters: neo.estimated_diameter?.meters
        ? (neo.estimated_diameter.meters.estimated_diameter_min +
            neo.estimated_diameter.meters.estimated_diameter_max) /
          2
        : null,

      // Convert string values to numbers; fallback to null
      miss_distance_km: Number(close?.miss_distance?.kilometers) || null,
      relative_velocity_kph:
        Number(close?.relative_velocity?.kilometers_per_hour) || null,
    };
  });

  const response = { date, objects };

  // Store response in cache
  cache.set(date, {
    value: response,
    expiresAt: Date.now() + TTL_MS,
  });

  return response;
});

// Start server
fastify.listen({
  port: Number(process.env.PORT ?? 3001),
  host: "0.0.0.0",
});
