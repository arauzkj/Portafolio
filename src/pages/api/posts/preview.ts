import type { APIRoute } from 'astro';
import { renderMarkdown } from '@lib/markdown';

export const POST: APIRoute = async ({ locals, request }) => {
  if (!locals.user) {
    return Response.json({ error: 'No autorizado.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (typeof body.content !== 'string') {
      return Response.json({ error: 'Contenido inválido.' }, { status: 400 });
    }

    const html = await renderMarkdown(body.content);
    return Response.json({ html });
  } catch {
    return Response.json(
      { error: 'No fue posible renderizar la vista previa.' },
      { status: 500 },
    );
  }
};
