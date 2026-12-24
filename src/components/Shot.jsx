import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function Shot({ src, caption }) {
  const url = useBaseUrl(src || '');
  return (
    <figure style={{ margin: '1.25rem 0 1.75rem', textAlign: 'center' }}>
      {src ? (
        <img
          src={url}
          alt={caption}
          loading="lazy"
          style={{ border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: 8, maxWidth: '100%' }}
        />
      ) : (
        <div
          style={{
            border: '1px dashed var(--ifm-color-emphasis-400)',
            borderRadius: 8,
            padding: '2.5rem 1rem',
            color: 'var(--ifm-color-emphasis-600)',
          }}
        >
          Ảnh minh hoạ đang được bổ sung
        </div>
      )}
      <figcaption style={{ marginTop: '0.5rem', fontStyle: 'italic', fontSize: '0.9rem', color: 'var(--ifm-color-emphasis-700)' }}>
        {caption}
      </figcaption>
    </figure>
  );
}
