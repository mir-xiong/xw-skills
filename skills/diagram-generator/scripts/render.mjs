#!/usr/bin/env node

/**
 * Diagram Renderer using beautiful-mermaid
 *
 * Usage:
 *   node render.mjs --input diagram.mmd --format ascii
 *   node render.mjs --code "graph TD; A-->B" --format svg --output diagram.svg
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    input: null,
    code: null,
    format: 'ascii',
    output: null,
    theme: 'default',
    bg: null,
    fg: null,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const next = args[i + 1];

    switch (arg) {
      case '--input':
      case '-i':
        options.input = next;
        i++;
        break;
      case '--code':
      case '-c':
        options.code = next;
        i++;
        break;
      case '--format':
      case '-f':
        options.format = next;
        i++;
        break;
      case '--output':
      case '-o':
        options.output = next;
        i++;
        break;
      case '--theme':
      case '-t':
        options.theme = next;
        i++;
        break;
      case '--bg':
        options.bg = next;
        i++;
        break;
      case '--fg':
        options.fg = next;
        i++;
        break;
      case '--help':
      case '-h':
        printHelp();
        process.exit(0);
    }
  }

  return options;
}

function printHelp() {
  console.log(`
Diagram Renderer using beautiful-mermaid

Usage:
  node render.mjs [options]

Options:
  -i, --input <file>     Input Mermaid file (.mmd)
  -c, --code <string>    Mermaid code as string
  -f, --format <type>    Output format: ascii, svg, mermaid, all (default: ascii)
  -o, --output <file>    Output file path
  -t, --theme <name>     Theme name (default, dark, github, etc.)
  --bg <color>           Background color (hex or CSS color)
  --fg <color>           Foreground color (hex or CSS color)
  -h, --help             Show this help message

Examples:
  node render.mjs --input diagram.mmd --format ascii
  node render.mjs --code "graph TD; A-->B" --format svg --output diagram.svg
  node render.mjs --input flow.mmd --format all --theme dark
`);
}

async function main() {
  const options = parseArgs();

  // Get Mermaid code
  let mermaidCode;
  if (options.code) {
    mermaidCode = options.code;
  } else if (options.input) {
    try {
      mermaidCode = readFileSync(resolve(options.input), 'utf-8');
    } catch (err) {
      console.error(`Error reading input file: ${err.message}`);
      process.exit(1);
    }
  } else {
    console.error('Error: Must provide either --input or --code');
    printHelp();
    process.exit(1);
  }

  // Import beautiful-mermaid dynamically
  let beautifulMermaid;
  try {
    beautifulMermaid = await import('beautiful-mermaid');
  } catch (err) {
    console.error('Error: beautiful-mermaid not installed');
    console.error('Please run: npm install beautiful-mermaid');
    process.exit(1);
  }

  const { renderMermaidASCII, renderMermaidSVG, THEMES } = beautifulMermaid;

  // Prepare theme options
  const themeOptions = {};
  if (options.bg) themeOptions.bg = options.bg;
  if (options.fg) themeOptions.fg = options.fg;
  if (options.theme && options.theme !== 'default' && THEMES[options.theme]) {
    Object.assign(themeOptions, THEMES[options.theme]);
  }

  // Render based on format
  try {
    if (options.format === 'mermaid' || options.format === 'all') {
      const output = mermaidCode.trim();
      if (options.output) {
        const outFile = options.format === 'all'
          ? options.output.replace(/\.[^.]+$/, '.mmd')
          : options.output;
        writeFileSync(outFile, output);
        console.log(`Mermaid code saved to: ${outFile}`);
      } else {
        console.log('\n=== Mermaid Code ===\n');
        console.log(output);
        console.log();
      }
    }

    if (options.format === 'ascii' || options.format === 'all') {
      const ascii = renderMermaidASCII(mermaidCode, {
        colorMode: 'none', // Plain ASCII without ANSI colors
      });

      if (options.output) {
        const outFile = options.format === 'all'
          ? options.output.replace(/\.[^.]+$/, '.txt')
          : options.output;
        writeFileSync(outFile, ascii);
        console.log(`ASCII diagram saved to: ${outFile}`);
      } else {
        console.log('\n=== ASCII Diagram ===\n');
        console.log(ascii);
        console.log();
      }
    }

    if (options.format === 'svg' || options.format === 'all') {
      const svg = renderMermaidSVG(mermaidCode, themeOptions);

      if (options.output) {
        const outFile = options.format === 'all'
          ? options.output.replace(/\.[^.]+$/, '.svg')
          : options.output;
        writeFileSync(outFile, svg);
        console.log(`SVG diagram saved to: ${outFile}`);
      } else {
        console.log('\n=== SVG Output ===\n');
        console.log(svg);
        console.log();
      }
    }

  } catch (err) {
    console.error(`Error rendering diagram: ${err.message}`);
    if (err.stack) {
      console.error(err.stack);
    }
    process.exit(1);
  }
}

main();
