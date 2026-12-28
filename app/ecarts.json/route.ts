import { getWeatherData } from "@/lib/weather-data"
import { loadClimateMap } from "@/lib/climate"

export const dynamic = "force-static"
export const revalidate = 86400

// L'écart à la normale du jour, ville par ville : les mêmes chiffres que la carte de l'accueil.
// Lu par leswww.com (hero de l'accueil) ; garder ces noms de champs.
export async function GET() {
  const { citiesFR, fetchedAt } = await getWeatherData()
  const climate = loadClimateMap()
  const month = new Date(fetchedAt).getMonth()
  // Relevé absent (échec Open-Meteo) : liste vide, jamais de faux zéros.
  const hasData = citiesFR.some((c) => c.apparent_temp_max !== 0 || c.temp_min !== 0)

  const villes = citiesFR.flatMap((c) => {
    const normal = climate[c.id]?.normal?.[month]
    if (!hasData || normal == null) return []
    return [{ nom: c.name, lat: c.lat, lon: c.lon, ecart: Math.round((c.apparent_temp_max - normal) * 10) / 10 }]
  })

  return Response.json({ releve: fetchedAt, unite: "°C", villes })
}
