# Third-party licences

This site ships one large file that is not its own code: a command-line tool
compiled to WebAssembly.

| File | What it does | Licence |
| --- | --- | --- |
| qpdf | Puts a password on a PDF, or takes one off | Apache-2.0 |

qpdf does not distribute a `NOTICE` file, so clause 4(d) of the Apache licence
does not apply.

Docsphin itself remains [MIT](LICENSE). Both licences permit commercial use and
redistribution, and neither requires this project to change its own licence.

## qpdf (PDF passwords)

| | |
| --- | --- |
| Served as | `public/qpdf/qpdf-cbd81a24.wasm` |
| Size | 1,274,647 bytes |
| SHA-256 | `cbd81a244d622a39e3cf16f2e589a9a0d7cc51f588d35b3dd6b425a677cc3f99` |
| Copied from | `node_modules/@jspawn/qpdf-wasm/qpdf.wasm` |
| Package | <https://www.npmjs.com/package/@jspawn/qpdf-wasm> |
| Original project | <https://github.com/qpdf/qpdf> |
| Licence | Apache-2.0 |
| Author | Jay Berkenbilt |

qpdf is a command-line tool for transforming PDFs, compiled to WebAssembly by the
`@jspawn/qpdf-wasm` package, which is itself Apache-2.0. The `.wasm` file is
copied out of `node_modules` unmodified by `scripts/copy-qpdf.mjs`, which refuses
to write a file whose SHA-256 does not match the one above.

It is used for two jobs, both run in the browser, so a PDF is opened on the device
that owns it rather than uploaded somewhere:

- `qpdf --decrypt --password=... in.pdf out.pdf` takes a known password, or the
  printing and copying restrictions, off a PDF such as a bank statement.
- `qpdf --job-json-file=job.json` puts an open password on a PDF with AES-256. The
  passwords go in through that job file, which exists only in qpdf's in-memory file
  system, because `--encrypt` would read a bare password as an option or an `@file`.
  The result is then checked with `qpdf --requires-password --password=... in.pdf`,
  where `=` ties the password to its option. Either way, a password that starts
  with `-` or `@` is never read as an option or an `@file`.

Passwords are passed to qpdf inside the tab and are never stored or sent.

qpdf releases before version 11 were under the Artistic Licence 2.0. The version
packaged here is Apache-2.0, matching the project's current licence.

## What Apache-2.0 asks of this repository

Clause 4 of the licence applies to anyone redistributing these files. In full, a
redistribution must:

- **(a)** give every recipient a copy of the licence;
- **(b)** carry prominent notices stating that the files were changed, if they were;
- **(c)** retain, in the source form of any derivative work, all copyright, patent,
  trademark and attribution notices from the source, excluding those that do not
  pertain to any part of the derivative work; and
- **(d)** include the contents of any `NOTICE` file distributed with the work,
  wherever such notices normally appear.

This file, together with the upstream links above, satisfies (a) and (c). The model
files are redistributed byte-for-byte and unmodified, so (b) does not apply. Neither
project ships a `NOTICE` file, so (d) does not apply.
