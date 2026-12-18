
import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

import {
  getPokemonCardById,
  type PokemonCardDetails,
} from "../../services/tcgdex";

export default function CardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [card, setCard] = useState<PokemonCardDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCard() {
      setLoading(true);
      setError("");
      setCard(null);

      try {
        if (!id) {
          throw new Error("Keine Karten-ID vorhanden");
        }

        const data = await getPokemonCardById(id);

        if (active) {
          setCard(data);
        }
      } catch (error) {
        if (active) {
          setError("Kartendetails konnten nicht geladen werden.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCard();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Lade Kartendetails...</Text>
      </View>
    );
  }

  if (error || !card) {
    return (
      <View style={styles.center}>
        <Text>{error || "Karte nicht gefunden"}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {card.image ? (
        <Image
          source={{ uri: `${card.image}/high.webp` }}
          style={styles.cardImage}
          resizeMode="contain"
        />
      ) : null}

      <Text style={styles.title}>{card.name}</Text>

      <Text style={styles.subtitle}>
        {card.set.name} · #{card.localId}
      </Text>

      <View style={styles.details}>
        <Text style={styles.sectionTitle}>
          Card Information
        </Text>

        <Text>Set: {card.set.name}</Text>
        <Text>Category: {card.category}</Text>

        {card.rarity && (
          <Text>Rarity: {card.rarity}</Text>
        )}

        {card.illustrator && (
          <Text>Illustrator: {card.illustrator}</Text>
        )}

        {card.hp != null && (
          <Text>HP: {card.hp}</Text>
        )}

        {card.types && card.types.length > 0 && (
          <Text>Type: {card.types.join(", ")}</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  cardImage: {
    width: "100%",
    height: 350,
    marginBottom: 20,
    marginTop: 70,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#777",
    textAlign: "center",
    marginTop: 6,
  },

  details: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    gap: 10,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
