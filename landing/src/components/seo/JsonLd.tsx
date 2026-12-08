/** Renders one or more JSON-LD blocks. Data is static and trusted (built in lib/seo.ts). */
export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static, trusted JSON-LD
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}
