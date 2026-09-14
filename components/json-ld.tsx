/**
 * Renders a JSON-LD structured data block.
 *
 * Structured data gives Google a machine readable description of the page,
 * which helps thin or newly published pages get picked up for indexing.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // The payload is built from our own static content, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
