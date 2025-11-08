import { NextRequest } from 'next/server';
import app from '@/api/index';

async function handler(req: NextRequest) {
  try {
    const pathname = req.nextUrl.pathname;
    const search = req.nextUrl.search;
    const method = req.method as string;

    // Construir la URL completa para Hono
    const url = new URL(pathname + search, req.url);

    // Leer el body si existe
    let body: string | undefined;
    if (method !== 'GET' && method !== 'HEAD') {
      try {
        body = await req.text();
      } catch {
        body = undefined;
      }
    }

    // Construir el request para Hono
    const honoRequest = new Request(url.toString(), {
      method,
      headers: Object.fromEntries(req.headers.entries()),
      body,
    });

    // Ejecutar la app de Hono
    const response = await app.fetch(honoRequest);

    // Convertir la respuesta de Hono a formato Next.js
    const headers = new Headers();
    response.headers.forEach((value, key) => {
      headers.set(key, value);
    });

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch (error) {
    console.error('Error in Hono handler:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const PATCH = handler;

