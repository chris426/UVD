import { Hono } from "hono";
import { paymentMiddleware, Network } from "x402-hono";

const app = new Hono();

// Configuración del middleware de pago x402
// Nota: Reemplaza "0xYourWalletAddress" con la dirección de wallet real del proyecto
app.use(
  paymentMiddleware(
    "0x2D1ea4BE39E06ea5a215F54979cB501D645AeB6C", // Dirección del wallet que recibirá los pagos
    {
      "/api/premium": {
        price: "$0.01",
        network: "avalanche-fuji" as Network,
        config: {
          description: "Access to premium dashboard",
        },
      },
      "/api/boost": {
        price: "$0.05",
        network: "avalanche-fuji" as Network,
        config: {
          description: "Boost your XP and rewards",
        },
      },
    },
    {
      url: "https://facilitator.ultravioletadao.xyz",
    }
  )
);

// Ruta pública
app.get("/api/public", (c) => {
  return c.json({ 
    message: "Public route - Ultravioleta DAO API",
    version: "1.0.0"
  });
});

// Ruta protegida con x402 - Dashboard premium
app.get("/api/premium", (c) => {
  return c.json({ 
    secret: "Welcome, UVDAO premium user!",
    features: [
      "Advanced analytics",
      "Priority support",
      "Exclusive content",
      "Boost multipliers"
    ]
  });
});

// Ruta protegida con x402 - Boost de XP
app.post("/api/boost", async (c) => {
  const body = await c.req.json();
  return c.json({ 
    success: true,
    message: "XP boost activated!",
    multiplier: 2,
    duration: "24 hours",
    data: body
  });
});

// Ruta para obtener métricas del usuario (simuladas por ahora)
app.get("/api/metrics/:address", (c) => {
  const address = c.req.param("address");
  
  // Datos simulados - en producción esto vendría de una base de datos
  return c.json({
    address,
    balance: "1,234.56",
    nfts: [
      { id: 1, name: "UVDAO Genesis", image: "/nft-1.png" },
      { id: 2, name: "UVDAO Elite", image: "/nft-2.png" },
    ],
    daysWithoutSelling: 45,
    experience: 1250,
    rank: "Explorer",
    camp: "Avalanche",
    level: 5,
  });
});

export default app;

