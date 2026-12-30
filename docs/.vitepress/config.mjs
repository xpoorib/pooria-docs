import { defineConfig } from 'vitepress'

const pooriaGrammar = {
  name: 'pooria',
  scopeName: 'source.pooria',
  aliases: ['por'],
  fileExtensions: ['por'],
  patterns: [
    { include: '#comments' },
    { include: '#strings' },
    { include: '#numbers' },
    { include: '#keywords' },
    { include: '#booleans' },
    { include: '#nil' },
    { include: '#prelude' },
    { include: '#types' },
    { include: '#operators' },
    { include: '#punctuation' },
  ],
  repository: {
    comments: {
      patterns: [
        {
          name: 'comment.line.number-sign.pooria',
          match: '#.*$',
        },
      ],
    },
    strings: {
      patterns: [
        {
          name: 'string.quoted.double.pooria',
          begin: '"',
          end: '"',
          patterns: [
            {
              name: 'constant.character.escape.pooria',
              match: '\\\\.',
            },
          ],
        },
      ],
    },
    numbers: {
      patterns: [
        {
          name: 'constant.numeric.hex.pooria',
          match: '\\b0[xX][0-9a-fA-F][0-9a-fA-F_]*\\b',
        },
        {
          name: 'constant.numeric.float.pooria',
          match: '\\b[0-9][0-9_]*\\.[0-9][0-9_]*([eE][+-]?[0-9]+)?\\b',
        },
        {
          name: 'constant.numeric.float.pooria',
          match: '\\b[0-9][0-9_]*[eE][+-]?[0-9]+\\b',
        },
        {
          name: 'constant.numeric.integer.pooria',
          match: '\\b[0-9][0-9_]*\\b',
        },
      ],
    },
    keywords: {
      patterns: [
        {
          name: 'keyword.control.pooria',
          match: '\\b(if|then|else|while|do|for|in|from|by|to|return|break|continue|raise|attempt|rescue|end)\\b',
        },
        {
          name: 'keyword.declaration.pooria',
          match: '\\b(function|native|type|let|fix|use)\\b',
        },
        {
          name: 'keyword.other.pooria',
          match: '\\b(as|be|set|to|and|or|not)\\b',
        },
      ],
    },
    booleans: {
      patterns: [
        {
          name: 'constant.language.boolean.pooria',
          match: '\\b(true|false)\\b',
        },
      ],
    },
    nil: {
      patterns: [
        {
          name: 'constant.language.nil.pooria',
          match: '\\bnil\\b',
        },
      ],
    },
    prelude: {
      patterns: [
        {
          name: 'support.function.prelude.pooria',
          match: '\\b(print|input|len|type_of|to_text|to_int|to_num|assert)\\b',
        },
      ],
    },
    types: {
      patterns: [
        {
          name: 'support.type.pooria',
          match: '\\b(Int|Num|Bool|Text|Void|Nil|Any|Func|Error|List|Map)\\b',
        },
      ],
    },
    operators: {
      patterns: [
        {
          name: 'keyword.operator.comparison.pooria',
          match: '==|!=|<=|>=|<|>',
        },
        {
          name: 'keyword.operator.arithmetic.pooria',
          match: '[+\\-*/%]',
        },
      ],
    },
    punctuation: {
      patterns: [
        {
          name: 'punctuation.terminator.pooria',
          match: '\\.',
        },
        {
          name: 'punctuation.separator.pooria',
          match: '[,:]',
        },
        {
          name: 'punctuation.bracket.pooria',
          match: '[()\\[\\]{}]',
        },
      ],
    },
  },
}

export default defineConfig({
  title: 'POORIA',
  description: 'Official documentation for the POORIA programming language',
  lang: 'en-US',
  base: '/',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#F5C518' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: 'POORIA Language Documentation' }],
    ['meta', { name: 'og:description', content: 'Official documentation for the POORIA programming language — a general-purpose, statically-typed language built from scratch.' }],
  ],

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      link: '/',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/guide/' },
          { text: 'Reference', link: '/reference/' },
          { text: 'Standard Library', link: '/stdlib/' },
          { text: 'Frameworks', link: '/frameworks/' },
          { text: 'Tools', link: '/tools/cli' },
          { text: 'Tutorials', link: '/tutorials/' },
        ],
      },
    },
    fa: {
      label: 'فارسی',
      lang: 'fa',
      link: '/fa/',
      dir: 'rtl',
      themeConfig: {
        nav: [
          { text: 'راهنما', link: '/fa/guide/' },
          { text: 'مرجع', link: '/fa/reference/' },
          { text: 'کتابخانه استاندارد', link: '/fa/stdlib/' },
          { text: 'فریم‌ورک‌ها', link: '/fa/frameworks/' },
          { text: 'ابزارها', link: '/fa/tools/cli' },
          { text: 'آموزش‌ها', link: '/fa/tutorials/' },
        ],
      },
    },
  },

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Guide', link: '/guide/' },
      { text: 'Reference', link: '/reference/' },
      { text: 'Standard Library', link: '/stdlib/' },
      { text: 'Frameworks', link: '/frameworks/' },
      { text: 'Tools', link: '/tools/cli' },
      { text: 'Tutorials', link: '/tutorials/' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/' },
            { text: 'Installation', link: '/guide/installation' },
            { text: 'Quick Start', link: '/guide/quick-start' },
            { text: 'Beginner Course', link: '/guide/beginner-course' },
          ],
        },
      ],
      '/reference/': [
        {
          text: 'Language Reference',
          items: [
            { text: 'Overview', link: '/reference/' },
            { text: 'Variables & Data Types', link: '/reference/variables' },
            { text: 'Operators & Control Flow', link: '/reference/operators' },
            { text: 'Functions', link: '/reference/functions' },
            { text: 'Modules & Imports', link: '/reference/modules' },
            { text: 'Error Handling', link: '/reference/errors' },
            { text: 'Memory Management', link: '/reference/memory' },
            { text: 'Grammar (EBNF)', link: '/reference/grammar' },
          ],
        },
      ],
      '/stdlib/': [
        {
          text: 'Standard Library',
          items: [
            { text: 'Overview', link: '/stdlib/' },
            { text: 'Prelude', link: '/stdlib/prelude' },
            { text: 'Math', link: '/stdlib/math' },
            { text: 'Strings', link: '/stdlib/strings' },
            { text: 'Collections', link: '/stdlib/collections' },
            { text: 'IO', link: '/stdlib/io' },
            { text: 'Files', link: '/stdlib/files' },
            { text: 'Time', link: '/stdlib/time' },
            { text: 'Conversion', link: '/stdlib/conversion' },
            { text: 'JSON', link: '/stdlib/json' },
            { text: 'Binary', link: '/stdlib/binary' },
            { text: 'Encoding', link: '/stdlib/encoding' },
            { text: 'Net', link: '/stdlib/net' },
            { text: 'HTTP', link: '/stdlib/http' },
          ],
        },
        {
          text: 'Application Stack',
          items: [
            { text: 'Web Framework', link: '/stdlib/web' },
            { text: 'API Layer', link: '/stdlib/api' },
            { text: 'Database', link: '/stdlib/db' },
          ],
        },
      ],
      '/frameworks/': [
        {
          text: 'Frameworks',
          items: [
            { text: 'Overview', link: '/frameworks/' },
            { text: 'POORIA Framework', link: '/frameworks/pooria-framework' },
            { text: 'POORIA Web', link: '/frameworks/pooria-web' },
            { text: 'POORIA UI', link: '/frameworks/pooria-ui' },
            { text: 'POORIA GPU', link: '/frameworks/pooria-gpu' },
            { text: 'POORIA Graphics', link: '/frameworks/pooria-graphics' },
            { text: 'POORIA Network', link: '/frameworks/pooria-network' },
            { text: 'POORIA Audio', link: '/frameworks/pooria-audio' },
            { text: 'POORIA Vision', link: '/frameworks/pooria-vision' },
            { text: 'POORIA Data', link: '/frameworks/pooria-data' },
            { text: 'POORIA Game', link: '/frameworks/pooria-game' },
            { text: 'POORIA Mobile', link: '/frameworks/pooria-mobile' },
            { text: 'POORIA XR', link: '/frameworks/pooria-xr' },
            { text: 'POORIA Robotics', link: '/frameworks/pooria-robotics' },
            { text: 'POORIA OS', link: '/frameworks/pooria-os' },
            { text: 'POORIA AI', link: '/frameworks/pooria-ai' },
            { text: 'POORIA Test', link: '/frameworks/pooria-test' },
            { text: 'POORIA Automation', link: '/frameworks/pooria-automation' },
          ],
        },
      ],
      '/tools/': [
        {
          text: 'Developer Tools',
          items: [
            { text: 'CLI Reference', link: '/tools/cli' },
            { text: 'Package Manager', link: '/tools/package-manager' },
            { text: 'Compiler & VM', link: '/tools/compiler' },
            { text: 'Debugger & LSP', link: '/tools/debugger' },
            { text: 'VS Code Extension', link: '/tools/vscode' },
            { text: 'REPL', link: '/tools/repl' },
          ],
        },
        {
          text: 'Integrations',
          items: [
            { text: 'POORIA AI', link: '/integration/pooria-ai' },
            { text: 'POORIA Hub', link: '/integration/pooria-hub' },
          ],
        },
      ],
      '/tutorials/': [
        {
          text: 'Tutorials',
          items: [
            { text: 'Overview', link: '/tutorials/' },
            { text: 'FizzBuzz', link: '/tutorials/fizzbuzz' },
            { text: 'Word Count', link: '/tutorials/wordcount' },
            { text: 'Statistics Calculator', link: '/tutorials/stats' },
            { text: 'Web Server', link: '/tutorials/web-server' },
            { text: 'JSON CRUD API', link: '/tutorials/api-crud' },
          ],
        },
      ],
      '/faq/': [
        {
          text: 'Help',
          items: [
            { text: 'FAQ', link: '/faq/' },
            { text: 'Troubleshooting', link: '/faq/troubleshooting' },
          ],
        },
      ],
      '/community/': [
        {
          text: 'Community',
          items: [
            { text: 'Contributing', link: '/community/contributing' },
          ],
        },
      ],
      '/changelog/': [
        {
          text: 'Releases',
          items: [
            { text: 'Changelog', link: '/changelog/' },
            { text: 'Migration Guide', link: '/changelog/migration' },
          ],
        },
      ],

      '/fa/guide/': [
        {
          text: 'เริ่มต้นใช้งาน',
          items: [
            { text: 'مقداره', link: '/fa/guide/' },
            { text: ' نصب', link: '/fa/guide/installation' },
            { text: 'شروع سریع', link: '/fa/guide/quick-start' },
            { text: 'دوره مقدماتی', link: '/fa/guide/beginner-course' },
          ],
        },
      ],
      '/fa/reference/': [
        {
          text: 'مرجع زبان',
          items: [
            { text: 'مرور کلی', link: '/fa/reference/' },
            { text: 'متغیرها و تایپ‌های داده', link: '/fa/reference/variables' },
            { text: 'عملگرها و کنترل جریان', link: '/fa/reference/operators' },
            { text: 'توابع', link: '/fa/reference/functions' },
            { text: 'ماژول‌ها', link: '/fa/reference/modules' },
            { text: 'مدیریت خطا', link: '/fa/reference/errors' },
            { text: 'مدیریت حافظه', link: '/fa/reference/memory' },
            { text: 'گرامر (EBNF)', link: '/fa/reference/grammar' },
          ],
        },
      ],
      '/fa/stdlib/': [
        {
          text: 'کتابخانه استاندارد',
          items: [
            { text: 'مرور کلی', link: '/fa/stdlib/' },
            { text: 'پرلود', link: '/fa/stdlib/prelude' },
            { text: 'Math', link: '/fa/stdlib/math' },
            { text: 'Strings', link: '/fa/stdlib/strings' },
            { text: 'Collections', link: '/fa/stdlib/collections' },
            { text: 'IO', link: '/fa/stdlib/io' },
            { text: 'Files', link: '/fa/stdlib/files' },
            { text: 'Time', link: '/fa/stdlib/time' },
            { text: 'Conversion', link: '/fa/stdlib/conversion' },
            { text: 'JSON', link: '/fa/stdlib/json' },
            { text: 'Binary', link: '/fa/stdlib/binary' },
            { text: 'Encoding', link: '/fa/stdlib/encoding' },
            { text: 'Net', link: '/fa/stdlib/net' },
            { text: 'HTTP', link: '/fa/stdlib/http' },
          ],
        },
        {
          text: 'بسته برنامه‌ای',
          items: [
            { text: 'فریم‌ورک Web', link: '/fa/stdlib/web' },
            { text: 'لایه API', link: '/fa/stdlib/api' },
            { text: 'دیتابیس', link: '/fa/stdlib/db' },
          ],
        },
      ],
      '/fa/frameworks/': [
        {
          text: 'فریم‌ورک‌ها',
          items: [
            { text: 'مرور کلی', link: '/fa/frameworks/' },
            { text: 'POORIA Framework', link: '/fa/frameworks/pooria-framework' },
            { text: 'POORIA Web', link: '/fa/frameworks/pooria-web' },
            { text: 'POORIA UI', link: '/fa/frameworks/pooria-ui' },
            { text: 'POORIA GPU', link: '/fa/frameworks/pooria-gpu' },
            { text: 'POORIA Graphics', link: '/fa/frameworks/pooria-graphics' },
            { text: 'POORIA Network', link: '/fa/frameworks/pooria-network' },
            { text: 'POORIA Audio', link: '/fa/frameworks/pooria-audio' },
            { text: 'POORIA Vision', link: '/fa/frameworks/pooria-vision' },
            { text: 'POORIA Data', link: '/fa/frameworks/pooria-data' },
            { text: 'POORIA Game', link: '/fa/frameworks/pooria-game' },
            { text: 'POORIA Mobile', link: '/fa/frameworks/pooria-mobile' },
            { text: 'POORIA XR', link: '/fa/frameworks/pooria-xr' },
            { text: 'POORIA Robotics', link: '/fa/frameworks/pooria-robotics' },
            { text: 'POORIA OS', link: '/fa/frameworks/pooria-os' },
            { text: 'POORIA AI', link: '/fa/frameworks/pooria-ai' },
            { text: 'POORIA Test', link: '/fa/frameworks/pooria-test' },
            { text: 'POORIA Automation', link: '/fa/frameworks/pooria-automation' },
          ],
        },
      ],
      '/fa/tools/': [
        {
          text: 'ابزارهای توسعه',
          items: [
            { text: 'مرجع CLI', link: '/fa/tools/cli' },
            { text: 'مدیریت بسته', link: '/fa/tools/package-manager' },
            { text: 'کامپایل‌ر و VM', link: '/fa/tools/compiler' },
            { text: 'Debugger و LSP', link: '/fa/tools/debugger' },
            { text: 'افکن VS Code', link: '/fa/tools/vscode' },
            { text: 'REPL', link: '/fa/tools/repl' },
          ],
        },
      ],
      '/fa/tutorials/': [
        {
          text: 'آموزش‌ها',
          items: [
            { text: 'مرور کلی', link: '/fa/tutorials/' },
            { text: 'فیز‌بوز', link: '/fa/tutorials/fizzbuzz' },
            { text: 'شمار کلمات', link: '/fa/tutorials/wordcount' },
            { text: 'محاسبات آماری', link: '/fa/tutorials/stats' },
            { text: 'سرور وب', link: '/fa/tutorials/web-server' },
            { text: 'API CRUD JSON', link: '/fa/tutorials/api-crud' },
          ],
        },
      ],
      '/fa/faq/': [
        {
          text: 'راهنمایی',
          items: [
            { text: 'پرسش‌های پرتکرار', link: '/fa/faq/' },
            { text: 'رفع خطا', link: '/fa/faq/troubleshooting' },
          ],
        },
      ],
      '/fa/community/': [
        {
          text: 'جامعه',
          items: [
            { text: 'مشارکت', link: '/fa/community/contributing' },
          ],
        },
      ],
      '/fa/changelog/': [
        {
          text: 'نسخه‌ها',
          items: [
            { text: 'گزارش تغییرات', link: '/fa/changelog/' },
            { text: 'راهنمای جابه‌جایی', link: '/fa/changelog/migration' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/xpoorib/pooria-language' },
    ],

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    editLink: {
      pattern: 'https://github.com/xpoorib/pooria-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024–2026 Pooria Bahrami. POORIA Language v0.1.0',
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    docFooter: {
      prev: 'Previous',
      next: 'Next',
    },

    lastUpdated: {
      text: 'Last updated',
    },

    returnToTopLabel: 'Back to top',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Theme',
    lightModeSwitchTitle: 'Switch to light mode',
    darkModeSwitchTitle: 'Switch to dark mode',
  },

  markdown: {
    languages: [pooriaGrammar],
    lineNumbers: false,
  },

  vite: {
    server: {
      cors: true,
      allowedHosts: true,
      hmr: {
        host: 'localhost',
      },
    },
    build: {
      minify: 'esbuild',
    },
  },
})
