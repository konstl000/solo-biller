#!/bin/bash
: ${SRC:="../solo-ui"}
cp "${SRC}"/src/Bill.svelte src/Bill.svelte
cp "${SRC}"/src/app.css src/
cp "${SRC}"/src/Explain.svelte src/
cp -R "${SRC}"/src/lib/images src/lib/
cp "${SRC}"/src/lib/types.ts src/lib/
cp "${SRC}"/src/lib/common.ts src/lib/
cp "${SRC}"/src/lib/constants.ts src/lib/
cp "${SRC}"/src/lib/stores.ts src/lib/
