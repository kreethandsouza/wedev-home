'use client'

import { useState } from 'react'
import { Highlight, type PrismTheme } from 'prism-react-renderer'
import { Check, Copy } from 'lucide-react'

// Greyscale syntax theme to stay inside the monochrome palette.
const theme: PrismTheme = {
  plain: { color: '#d4d4d8', backgroundColor: '#0d0d0d' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#71717a', fontStyle: 'italic' } },
    { types: ['keyword', 'tag', 'selector', 'important'], style: { color: '#ffffff', fontWeight: 'bold' } },
    { types: ['string', 'attr-value', 'char', 'regex'], style: { color: '#e4e4e7' } },
    { types: ['number', 'boolean', 'constant', 'symbol'], style: { color: '#a1a1aa' } },
    { types: ['function', 'class-name', 'builtin'], style: { color: '#fafafa' } },
    { types: ['punctuation', 'operator'], style: { color: '#71717a' } },
  ],
}

export default function CodeBlock({ code, lang, filename }: { code: string; lang: string; filename?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-line bg-[#0d0d0d]">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs text-mute">
        <span>{filename ?? lang}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          aria-label="Copy code"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </figcaption>
      <Highlight theme={theme} code={code} language={lang}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, k) => (
                  <span key={k} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </figure>
  )
}
