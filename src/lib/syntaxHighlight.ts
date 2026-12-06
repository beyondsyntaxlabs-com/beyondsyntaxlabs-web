/**
 * Lightweight, single-pass, zero-dependency syntax highlighter for
 * Java, JavaScript, TypeScript, JSX/TSX, SQL, JSON, and Shell code blocks.
 * Works on HTML-escaped code strings and outputs One Dark / JetBrains `.tok-*` spans.
 */

const KEYWORDS = new Set([
  // JS / TS
  "function", "const", "let", "var", "return", "if", "else", "while", "for",
  "do", "switch", "case", "default", "break", "continue", "try", "catch",
  "finally", "throw", "new", "typeof", "instanceof", "in", "of", "import",
  "export", "from", "as", "async", "await", "yield", "class", "extends",
  "implements", "interface", "type", "enum", "readonly", "keyof", "void",
  // Java
  "public", "private", "protected", "static", "final", "abstract", "synchronized",
  "volatile", "transient", "native", "package", "throws", "record", "sealed",
  "permits", "non-sealed", "super", "this", "boolean", "int", "long", "double",
  "float", "char", "byte", "short",
  // SQL
  "SELECT", "FROM", "WHERE", "ORDER", "BY", "LIMIT", "OFFSET", "INSERT",
  "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE", "INDEX",
  "JOIN", "LEFT", "INNER", "ON", "AND", "OR", "NOT", "AS", "GROUP", "HAVING",
]);

const LITERALS = new Set([
  "true", "false", "null", "undefined", "NaN", "Infinity",
]);

// Single-pass tokenizer over HTML-escaped text (so &quot;, &#39;, &lt;, &gt;, &amp; are preserved safely)
const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(&quot;(?:\\.|(?!&quot;)[^\\\n])*&quot;|&#x?27;(?:\\.|(?!&#x?27;)[^\\\n])*&#x?27;|&#39;(?:\\.|(?!&#39;)[^\\\n])*&#39;|`(?:\\.|[^`\\])*`)|(@[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?(?:ms|MB|GB|L|f|d)?\b)|(\b[A-Za-z_]\w*\b)(?=\s*\()|(\b[A-Za-z_]\w*\b)/g;

export function highlightEscapedCode(escapedCode: string): string {
  return escapedCode.replace(
    TOKEN_REGEX,
    (
      match,
      comment: string | undefined,
      str: string | undefined,
      annotation: string | undefined,
      num: string | undefined,
      fnCall: string | undefined,
      ident: string | undefined
    ) => {
      if (comment) return `<span class="tok-comment">${comment}</span>`;
      if (str) return `<span class="tok-string">${str}</span>`;
      if (annotation) return `<span class="tok-annotation">${annotation}</span>`;
      if (num) return `<span class="tok-number">${num}</span>`;
      if (fnCall) {
        if (KEYWORDS.has(fnCall)) {
          return `<span class="tok-keyword">${fnCall}</span>`;
        }
        return `<span class="tok-method">${fnCall}</span>`;
      }
      if (ident) {
        if (KEYWORDS.has(ident)) {
          return `<span class="tok-keyword">${ident}</span>`;
        }
        if (LITERALS.has(ident)) {
          return `<span class="tok-literal">${ident}</span>`;
        }
        if (/^[A-Z][A-Za-z0-9_]*$/.test(ident)) {
          return `<span class="tok-type">${ident}</span>`;
        }
      }
      return match;
    }
  );
}

/**
 * Enhances raw book HTML by syntax-highlighting any <pre><code> block
 * that is not already tokenized with `.tok-*` spans and is not a plain ASCII diagram.
 */
export function highlightHtmlCodeBlocks(html: string): string {
  return html.replace(
    /(<pre[^>]*>\s*<code([^>]*)>)([\s\S]*?)(<\/code>\s*<\/pre>)/gi,
    (full, openTag: string, codeAttrs: string, inner: string, closeTag: string) => {
      // Skip if already tokenized or explicitly plain-code/diagram/text
      if (
        inner.includes('class="tok-') ||
        /plain-code|language-text|language-diagram/i.test(codeAttrs)
      ) {
        return full;
      }

      // Skip if inner contains nested HTML tags (e.g. custom line-number divs)
      if (/<[a-z][\s\S]*>/i.test(inner)) {
        return full;
      }

      const highlighted = highlightEscapedCode(inner);
      return `${openTag}${highlighted}${closeTag}`;
    }
  );
}
