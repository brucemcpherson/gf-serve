/**
 * used to include code in htmloutput
 * @nameSpace Include
 */
var Include = (function (ns) {
  function stripImportsExports(source) {
    // ---------------------------------------------------------------------------
    // Collect a complete statement (handles multi-line braces / parens)
    // ---------------------------------------------------------------------------
    function collectStatement(lines, startIndex) {
      let statement = lines[startIndex];
      let lineCount = 1;

      // Only bother with multi-line collection for import/export openers
      const trimmed = statement.trimStart();
      if (!trimmed.startsWith("import") && !trimmed.startsWith("export")) {
        return { fullStatement: statement, lineCount };
      }

      // Keep pulling lines as long as the statement is clearly incomplete
      while (isIncomplete(statement) && startIndex + lineCount < lines.length) {
        statement += "\n" + lines[startIndex + lineCount];
        lineCount++;
      }

      return { fullStatement: statement, lineCount };
    }

    /**
     * Returns true if the statement so far is definitely not yet finished.
     * Two independent signals — either one means "keep going":
     *   1. Unbalanced brackets (more opens than closes)
     *   2. Last non-empty line ends with a continuation token (=>, , \ ( = | || ?? &&)
     */
    function isIncomplete(text) {
      const stripped = removeStringsAndComments(text);

      // 1. Unbalanced brackets
      const opens = (stripped.match(/[\(\[\{]/g) || []).length;
      const closes = (stripped.match(/[\)\]\}]/g) || []).length;
      if (opens > closes) return true;

      // 2. Trailing continuation token on the last non-empty line
      const lastLine =
        text
          .split("\n")
          .filter((l) => l.trim())
          .pop() || "";
      const trail = lastLine.trimEnd();
      if (/(?:=>|[,\\(=|&]|\|\||\?\?|&&)$/.test(trail)) return true;

      return false;
    }

    /** Naive removal of string literals and line comments to clean up bracket counting */
    function removeStringsAndComments(text) {
      return text
        .replace(/`[^`]*`/gs, '""') // template literals
        .replace(/"(?:[^"\\]|\\.)*"/g, '""') // double-quoted strings
        .replace(/'(?:[^'\\]|\\.)*'/g, "''") // single-quoted strings
        .replace(/\/\/.*/g, ""); // line comments
    }

    // ---------------------------------------------------------------------------
    // Transform a single (possibly multi-line) statement
    // ---------------------------------------------------------------------------
    function transformStatement(stmt) {
      const trimmed = stmt.trimStart();

      // ── export default <expr> ──────────────────────────────────────────────
      if (/^export\s+default\s+/.test(trimmed)) {
        return stmt.replace(/^(\s*)export\s+default\s+/, "$1");
      }

      // ── export <declaration> ───────────────────────────────────────────────
      if (
        /^export\s+(const|let|var|function\*?|async\s+function\*?|class)\s+/.test(
          trimmed,
        )
      ) {
        return stmt.replace(/^(\s*)export\s+/, "$1");
      }

      // ── export { … } [from '…'] or export * from '…' ──────────────────────
      if (/^export\s*[\{*]/.test(trimmed) || /^export\s+\*/.test(trimmed)) {
        return commentOut(stmt);
      }

      // ── import … ──────────────────────────────────────────────────────────
      if (/^import\s/.test(trimmed)) {
        return commentOut(stmt);
      }

      // Everything else — leave untouched
      return stmt;
    }

    // ---------------------------------------------------------------------------
    // Comment-out helper
    // ---------------------------------------------------------------------------
    function commentOut(stmt) {
      return stmt
        .split("\n")
        .map((line, idx) => {
          if (idx === 0) return line.replace(/^(\s*)/, "$1// ");
          return "// " + line;
        })
        .join("\n");
    }
    const lines = source.split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const { fullStatement, lineCount } = collectStatement(lines, i);
      const transformed = transformStatement(fullStatement);
      out.push(transformed);
      i += lineCount;
    }

    return out.join("\n");
  }

  ns.stripEsmKeywords = (content) => {
    if (typeof content !== "string") {
      console.log(
        "attempted to stripEsmKeywords on non-string; returning content",
        content,
      );
      return content;
    }
    return stripImportsExports(content);
  };

  /**
   * given an array of file names, it will process and return them
   * @param {string[]} scripts
   * @param {string} ext
   * @param {boolean} isJs
   */
  ns.processFiles = function (scripts, ext, isJs) {
    return scripts
      .map(function (d) {
        var content = ScriptApp.getResource(d + (ext || "")).getDataAsString();
        var processed = ns.stripEsmKeywords(content);
        return isJs
          ? "<script>\n" +
              processed +
              "\n//# sourceURL=gas-fakes:///" +
              d +
              (ext || ".js") +
              "\n</script>\n"
          : processed;
      })
      .join("\n");
  };

  ns.gs = function (scripts) {
    return scripts
      .map(function (d) {
        var content = ScriptApp.getResource(d).getDataAsString();
        var processed = ns.stripEsmKeywords(content);
        return (
          "<script>\n" +
          processed +
          "\n//# sourceURL=gas-fakes:///" +
          d +
          ".gs\n</script>"
        );
      })
      .join("\n");
  };

  ns.html = function (scripts, ext) {
    return scripts
      .map(function (d) {
        var content = HtmlService.createHtmlOutputFromFile(
          d + (ext || ""),
        ).getContent();
        return ns.stripEsmKeywords(content);
      })
      .join("\n");
  };

  ns.js = function (scripts) {
    return scripts
      .map(function (d) {
        var content = HtmlService.createHtmlOutputFromFile(
          d + ".js",
        ).getContent();
        var processed = ns.stripEsmKeywords(content);
        return (
          "<script>\n" +
          processed +
          "\n//# sourceURL=gas-fakes:///" +
          d +
          ".js\n</script>"
        );
      })
      .join("\n");
  };

  ns.css = function (scripts) {
    return scripts
      .map(function (d) {
        var content = HtmlService.createHtmlOutputFromFile(
          d + ".css",
        ).getContent();
        var processed = ns.stripEsmKeywords(content);
        return (
          "<style>\n" +
          processed +
          "\n/*# sourceURL=gas-fakes:///" +
          d +
          ".css */\n</style>"
        );
      })
      .join("\n");
  };

  return ns;
})(Include || {});

// export { Include };
