import { describe, it, expect, vi } from "vitest"

const base = { id: "lille", name: "Lille", lat: 50.63, lon: 3.07 }
const weather = vi.hoisted(() => ({ value: {} as unknown }))
vi.mock("@/lib/weather-data", () => ({ getWeatherData: async () => weather.value }))
vi.mock("@/lib/climate", () => ({ loadClimateMap: () => ({ lille: { normal: [3, 4, 7, 11, 16, 19, 22, 22, 18, 13, 7, 3] } }) }))

import { GET } from "@/app/ecarts.json/route"

describe("ecarts.json", () => {
  it("donne l'écart à la normale du mois", async () => {
    weather.value = { fetchedAt: "2026-12-28T03:00:00.000Z", citiesFR: [{ ...base, apparent_temp_max: 9, temp_min: 5 }] }
    expect((await (await GET()).json()).villes).toEqual([{ nom: "Lille", lat: 50.63, lon: 3.07, ecart: 6 }])
  })
  it("rend une liste vide quand le relevé a échoué", async () => {
    weather.value = { fetchedAt: "2026-12-28T03:00:00.000Z", citiesFR: [{ ...base, apparent_temp_max: 0, temp_min: 0 }] }
    expect((await (await GET()).json()).villes).toEqual([])
  })
})
