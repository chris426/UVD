# 🚀 Guía de Despliegue en Vercel

Esta guía te ayudará a desplegar la aplicación Ultravioleta DAO en Vercel.

## 📋 Prerrequisitos

1. Una cuenta en [Vercel](https://vercel.com)
2. El proyecto en un repositorio de GitHub, GitLab o Bitbucket
3. Tu WalletConnect Project ID

## 🔧 Pasos para Desplegar

### Opción 1: Despliegue desde la CLI de Vercel

1. **Instala la CLI de Vercel** (si no la tienes):
   ```bash
   npm i -g vercel
   ```

2. **Inicia sesión en Vercel**:
   ```bash
   vercel login
   ```

3. **Despliega el proyecto**:
   ```bash
   vercel
   ```
   
   Sigue las instrucciones:
   - ¿Quieres sobrescribir la configuración? → **No**
   - ¿Qué directorio quieres desplegar? → **./** (presiona Enter)
   - ¿Quieres modificar los ajustes? → **No**

4. **Configura las variables de entorno**:
   ```bash
   vercel env add NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
   ```
   Ingresa tu WalletConnect Project ID cuando se solicite.

5. **Despliega a producción**:
   ```bash
   vercel --prod
   ```

### Opción 2: Despliegue desde el Dashboard de Vercel

1. **Conecta tu repositorio**:
   - Ve a [vercel.com/new](https://vercel.com/new)
   - Conecta tu repositorio de GitHub/GitLab/Bitbucket
   - Selecciona el proyecto `UVD`

2. **Configura el proyecto**:
   - **Framework Preset**: Next.js (se detecta automáticamente)
   - **Root Directory**: `./` (o deja en blanco)
   - **Build Command**: `npm run build` (por defecto)
   - **Output Directory**: `.next` (por defecto)
   - **Install Command**: `npm install` (por defecto)

3. **Configura las Variables de Entorno**:
   - En la sección "Environment Variables", agrega:
     - **Name**: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
     - **Value**: Tu WalletConnect Project ID
     - **Environment**: Production, Preview, Development (marca todas)

4. **Despliega**:
   - Haz clic en "Deploy"
   - Espera a que se complete el build
   - Tu aplicación estará disponible en `https://tu-proyecto.vercel.app`

## 🔐 Variables de Entorno Requeridas

Asegúrate de configurar estas variables en Vercel:

| Variable | Descripción | Dónde obtenerla |
|----------|-------------|-----------------|
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | Project ID de WalletConnect | [cloud.walletconnect.com](https://cloud.walletconnect.com) |

## 📝 Notas Importantes

### Configuración de Wallet para Pagos

La dirección del wallet que recibe los pagos está configurada en `api/index.ts`:
```typescript
"0x2D1ea4BE39E06ea5a215F54979cB501D645AeB6C"
```

Si necesitas cambiarla, edita el archivo antes de desplegar.

### Red de Blockchain

El proyecto está configurado para usar **Avalanche Fuji (testnet)** por defecto. Para producción:

1. Edita `api/index.ts` y cambia `"avalanche-fuji"` a `"avalanche"`
2. Edita `app/providers.tsx` y cambia `avalancheFuji` a `avalanche`

### Dominio Personalizado

Después del despliegue, puedes configurar un dominio personalizado:

1. Ve a tu proyecto en Vercel
2. Settings → Domains
3. Agrega tu dominio personalizado

## 🐛 Solución de Problemas

### Error: "Module not found"
- Asegúrate de que todas las dependencias estén en `package.json`
- Verifica que `npm install` se ejecute correctamente

### Error: "Environment variable not found"
- Verifica que hayas configurado `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` en Vercel
- Asegúrate de que la variable esté disponible para todos los ambientes

### Error en las rutas de API
- Las rutas de API están configuradas en `app/api/[...path]/route.ts`
- Vercel maneja automáticamente las rutas de Next.js App Router

### Build falla
- Revisa los logs de build en Vercel
- Verifica que TypeScript compile sin errores: `npm run build`

## 🔄 Actualizaciones Futuras

Cada vez que hagas push a tu repositorio:
- Vercel creará un preview deployment automáticamente
- Si haces push a la rama principal, se desplegará a producción

## 📚 Recursos Adicionales

- [Documentación de Vercel](https://vercel.com/docs)
- [Documentación de Next.js](https://nextjs.org/docs)
- [WalletConnect Cloud](https://cloud.walletconnect.com)

