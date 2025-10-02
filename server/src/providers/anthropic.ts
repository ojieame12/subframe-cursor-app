import { z } from 'zod';

export interface ClaudeJSONOptions<T> {
  model: string;
  system?: string;
  input: string;
  schema: z.ZodType<T>;
}

export async function generateClaudeJSON<T>({ model, system, input, schema }: ClaudeJSONOptions<T>): Promise<T> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error('Missing ANTHROPIC_API_KEY');
  const version = process.env.ANTHROPIC_VERSION || '2023-06-01';
  const body: any = {
    model,
    max_tokens: 2000,
    messages: [
      { role: 'user', content: input }
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'structured_output',
        schema: schemaToJSONSchema(schema)
      }
    }
  };
  if (system) body.system = system;
  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': version,
    },
    body: JSON.stringify(body)
  });
  if (!resp.ok) throw new Error(`Anthropic error ${resp.status}: ${await resp.text()}`);
  const json: any = await resp.json();
  const text = json?.content?.[0]?.text ?? '';
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error('Claude did not return valid JSON'); }
  return schema.parse(parsed);
}

function schemaToJSONSchema(schema: z.ZodTypeAny): any {
  // Minimal conversion for common types used here; for complex shapes, use zod-to-json-schema
  const def = (schema as any)._def;
  switch (def?.typeName) {
    case z.ZodFirstPartyTypeKind.ZodString: return { type: 'string' };
    case z.ZodFirstPartyTypeKind.ZodNumber: return { type: 'number' };
    case z.ZodFirstPartyTypeKind.ZodBoolean: return { type: 'boolean' };
    case z.ZodFirstPartyTypeKind.ZodArray: return { type: 'array', items: schemaToJSONSchema(def.type) };
    case z.ZodFirstPartyTypeKind.ZodObject:
      const shape = def.shape();
      const properties: any = {}; const required: string[] = [];
      for (const k of Object.keys(shape)) { properties[k] = schemaToJSONSchema(shape[k]); if (!shape[k].isOptional()) required.push(k); }
      return { type: 'object', properties, required };
    default: return { type: 'string' };
  }
}
