import { useEffect, useState } from 'react';
import { Button } from '@anidotdev/stratalui';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import tsx from 'shiki/langs/tsx.mjs';
import ts from 'shiki/langs/typescript.mjs';
import js from 'shiki/langs/javascript.mjs';
import sh from 'shiki/langs/bash.mjs';
import css from 'shiki/langs/css.mjs';
import vitesse from 'shiki/themes/vitesse-light.mjs';
import { copyText } from '../lib/copy';

const supported = new Set(['tsx', 'ts', 'sh', 'js', 'css']);
const highlighter = createHighlighterCore({
  themes: [vitesse],
  langs: [tsx, ts, js, sh, css],
  engine: createJavaScriptRegexEngine(),
});

interface Props {
  code: string;
  lang?: string;
}

export default function CodeBlock({ code, lang = 'tsx' }: Props) {
  const [html, setHtml] = useState('');
  const language = supported.has(lang) ? lang : 'tsx';

  useEffect(() => {
    let active = true;
    highlighter
      .then((instance) => {
        if (active) setHtml(instance.codeToHtml(code, { lang: language, theme: 'vitesse-light' }));
      })
      .catch(() => { if (active) setHtml(''); });
    return () => { active = false; };
  }, [code, language]);

  return (
    <div className="docs-code-wrap">
      <div className="docs-code-bar">
        <span className="mono-label">{lang}</span>
        <Button
          size="sm"
          variant="ghost"
          icon="copy"
          iconOnly
          ariaLabel={`Copy ${lang} code`}
          onClick={() => copyText(code, 'code copied')}
        />
      </div>
      <div className="docs-code" role="region" aria-label={`${lang} code`}>
        {html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <pre><code>{code}</code></pre>}
      </div>
    </div>
  );
}
