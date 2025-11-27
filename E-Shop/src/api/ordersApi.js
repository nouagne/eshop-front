import { BFF_BASE_URL } from "./config";

// Crée une commande côté BFF.
// Payload attendu:
// {
//   customerId: string,
//   items: [{ productId: string, quantity: number }]
// }
export async function createOrder(orderRequest) {
  
  const response = await fetch(`${BFF_BASE_URL}/bff/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderRequest),
  });

  if (!response.ok) {
    // On essaye de récupérer un message d'erreur plus précis si fourni par la BFF
    let errorMessage = `Erreur lors de la création de la commande (${response.status})`;
    try {
      const errorBody = await response.json();
      if (errorBody && errorBody.message) {
        errorMessage = errorBody.message;
      }
    } catch (_) {
      // ignore si le body n'est pas JSON
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  return data; // à adapter selon la réponse de ta BFF (id de commande, etc.)
}