type RawgGame = {
  id: number
  name: string
  background_image: string | null
  released: string | null
  platforms:
    | {
        platform: {
          name: string
        }
      }[]
    | null
  genres: {
    name: string
  }[]
}

export async function searchRawgGames(searchTerm: string) {
  const apiKey = process.env.RAWG_API_KEY

  if (!apiKey) {
    throw new Error("RAWG_API_KEY is not configured")
  }

  const url = new URL("https://api.rawg.io/api/games")

  url.searchParams.set("key", apiKey)
  url.searchParams.set("search", searchTerm)
  url.searchParams.set("page_size", "5")

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`RAWG request failed: ${response.status}`)
  }

  const data = await response.json()

  if (!Array.isArray(data.results)) {
    throw new Error("Invalid RAWG search response")
  }

  return data.results.map((game: RawgGame) => ({
    id: game.id,
    name: game.name,
    developer: null,
    image: game.background_image,
    released: game.released,
    platforms: game.platforms?.map((item) => item.platform.name) ?? [],
    genres: game.genres?.map((genre) => genre.name) ?? [],
    manual: false,
  }))
}
