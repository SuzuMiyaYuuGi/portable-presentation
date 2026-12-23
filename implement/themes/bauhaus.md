# bauhaus: implement

Read this while building a deck from `assets/templates/bauhaus.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/bauhaus/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/bauhaus.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme bauhaus --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bh | — | รูปทรง คือภาษา |
| 2 | bh | — | เริ่มจากรูปที่ทุกคนวาดได้ |
| 3 | bh | — | ทุกชิ้นงาน ต้องมีเหตุผล |
| 4 | bh | — | 60 ชั่วโมง ทอเป็นผืนเดียว |
| 5 | bh | — | เดินจากวงนอก เข้าหาแกน |
| 6 | bh | — | โคมหนึ่งดวง สี่ชิ้นส่วน |
| 7 | bh | — | หนึ่งวันในโรงงาน |
| 8 | bh | — | เริ่มจาก เส้นแรก ของคุณ |

### Style-owned classes

`.bar7` `.c1-art` `.c1-lead` `.c1-y` `.c8` `.d-note` `.d-title` `.diag` `.hour` `.lamp` `.q8` `.q8-t` `.ring-l` `.rings5` `.t2` `.w-side` `.w0` `.weave`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
