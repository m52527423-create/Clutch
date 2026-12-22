// Ranked + results card style «Матовый графит» (chosen 22.12.2026): Unbounded for titles, Onest for data,
// flat graphite panels, fine film grain, thin orange rule; no glow. Appended after each card's own CSS.
export function cardStyle(base: string): string {
  return `@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-cyrillic-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-latin-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-cyrillic-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-latin-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-cyrillic-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-latin-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-400-normal.woff2) format('woff2');font-weight:400;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-400-normal.woff2) format('woff2');font-weight:400;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-500-normal.woff2) format('woff2');font-weight:500;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-500-normal.woff2) format('woff2');font-weight:500;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
body{font-family:'Onest',sans-serif}
.title,.nick,.ta em,.pe em,.mname,.er,.sc .tn,.score .mid b,.bp .big,.mvs b,.brand b{font-family:'Unb','Onest',sans-serif;font-style:normal}
.lab,.chip,.brand i,.foot b,.cap,.ts,.kick,.ps small,.pe small,.ta small,.ch small,.score .mid small,.tr.hd,.mvs small,.bp small{font-family:'Onest','Onest',sans-serif;font-style:normal}
.ps b,.nums,.pe em,.ta em,.score .mid b,.mvs b{font-family:'Onest','Unb',sans-serif;font-style:normal}
.title span{font-style:normal}

.nick,.pe em,.ta em,.er,.mvs b{font-family:'Onest',sans-serif}

html,body{background:#0D0D0F}
.bg{background:#0E0E11}
.bg:after{background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");opacity:.07;mix-blend-mode:screen}
.bg:before{content:'';position:absolute;left:24px;right:24px;top:0;height:3px;background:#FF5500}
.panel,.pc,.row{background:#16161A;border:1px solid #232328;box-shadow:none}
.ps{background:#121215;border-top:1px solid #232328}
.title{font-weight:800;font-size:40px;letter-spacing:-.02em;text-transform:uppercase}
.title span{color:#FF5500}
.kick{color:rgba(255,255,255,.5);letter-spacing:.24em;font-weight:600}
.nick{font-weight:700;letter-spacing:-.01em}
.pn{font-size:18px}
.ta em{font-weight:800;font-size:28px}
.pe em{font-weight:700;font-size:19px}
.mname{font-weight:800;font-size:30px;text-transform:uppercase}
.sc .tn{font-weight:800;font-size:21px;text-transform:uppercase}
.score .mid b{font-weight:800;font-size:46px}
.score .mid b i{font-style:normal}
.bp .big{font-weight:800;font-size:26px;text-transform:uppercase}
.mvs b{font-weight:700;font-size:22px}
.brand b{font-weight:800;font-size:22px;letter-spacing:.02em}
.er{font-weight:700}
.sc.l{background:#17223A}.sc.r{background:#2A1C12}
.score .mid{background:linear-gradient(90deg,#17223A,#2A1C12)}
.score{border-color:#232328}
`;
}
