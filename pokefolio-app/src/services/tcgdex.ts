
export type PokemonCard = {
  id: string;
  localId: string;
  name: string;
  image?: string;
};

export type PokemonCardDetails = PokemonCard & {
  category: string;
  rarity?: string;
  illustrator?: string;
  hp?: number;
  types?: string[];

  set: {
    id: string;
    name: string;
  };
};

export async function getPokemonCards(): Promise<PokemonCard[]> {
  const response = await fetch(
    "https://api.tcgdex.net/v2/en/sets/151"
  );

  if (!response.ok) {
    throw new Error("Fehler beim Laden der Pokémon-Karten");
  }

  const data = await response.json();

  return data.cards;
}

export async function getPokemonCardById(
  id: string
): Promise<PokemonCardDetails> {
  const response = await fetch(
    `https://api.tcgdex.net/v2/en/cards/${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error("Kartendetails konnten nicht geladen werden");
  }

  const data: PokemonCardDetails = await response.json();

  return data;
}
