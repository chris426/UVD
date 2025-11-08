# 🚀 Guía de Configuración Rápida

## Pasos para iniciar el proyecto

### 1. Instalar dependencias

```bash
cd UVD
npm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=tu-project-id-aqui
```

**Obtén tu WalletConnect Project ID:**
1. Ve a https://cloud.walletconnect.com
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Copia el Project ID

### 3. Configurar dirección de wallet para pagos

Edita el archivo `api/index.ts` y reemplaza:

```typescript
"0xYourWalletAddress"
```

Con la dirección real de tu wallet que recibirá los pagos de x402.

### 4. Ejecutar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🔧 Configuración de Red

El proyecto está configurado para usar **Avalanche Fuji (testnet)** por defecto.

Para cambiar a mainnet, edita `api/index.ts` y `app/providers.tsx`:

- En `api/index.ts`: Cambia `"avalanche-fuji"` a `"avalanche"`
- En `app/providers.tsx`: Cambia `avalancheFuji` a `avalanche`

## 📝 Notas Importantes

- Los datos de métricas están **simulados** por ahora
- Asegúrate de tener fondos en tu wallet de testnet para probar los pagos
- El facilitador oficial de Ultravioleta DAO está configurado: `https://facilitator.ultravioletadao.xyz`

## 🐛 Solución de Problemas

### Error: "x402-hono not found"
Si el paquete no está disponible en npm, puedes:
1. Verificar si existe en otro registro
2. Usar una versión alternativa
3. Contactar al equipo de Ultravioleta DAO

### Error de conexión de wallet
- Asegúrate de tener una extensión de wallet instalada (MetaMask, etc.)
- Verifica que estés en la red correcta (Avalanche Fuji)

### Error de CORS
- Las rutas de API están configuradas en `app/api/[...path]/route.ts`
- Verifica que el servidor esté corriendo correctamente

