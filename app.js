// app.js — FullTrailer: landing + docs on the latest published this.gui (browser bundle, window.GUI) and this.me (window.Me). No build step.
(function () {
  var G = window.GUI;
  var root = document.getElementById("root");
  if (!G || typeof G.mount !== "function" || !window.React) return; // the <noscript> content is the fallback
  var A = { mount: G.mount };
  var h = window.React.createElement, React = window.React;

  var N = function (type, id, props, children) {
    var p = Object.assign({}, props || {});
    if (id) p["data-gui-node-id"] = id;
    var node = { type: type, props: p };
    if (children) node.children = children;
    return node;
  };

  // ── Language: .me holds the texts, idioma is only a read filter ─────────────────────────────────────
  // apps.fulltrailer.textos.<key>.<es|en|ja>  every visible text, keyed by its node id (see textos.js)
  // apps.fulltrailer.idioma                   the language the page reads
  // Reads go through me("path"): in this kernel a call with no argument, me.a.b(), clears the value.
  var me = window.FullTrailerMe;
  if (!me) return;
  var IDIOMAS = ["es", "en", "ja"];
  var IDIOMA_DEFAULT = "es";
  var P_IDIOMA = "apps.fulltrailer.idioma";
  var P_TEXTOS = "apps.fulltrailer.textos.";
  var P_IDIOMAS = "apps.fulltrailer.idiomas.";
  var rt = G.createMeRuntime(me); // the notifier the GUI subscribes to; kernel writes are announced with rt.notify()

  function idiomaActual() {
    var l = me(P_IDIOMA);
    return IDIOMAS.indexOf(l) >= 0 ? l : IDIOMA_DEFAULT;
  }

  // The text of a key in the current language. A missing translation is shown as ⟦lang:key⟧ and
  // is never replaced by the text of another language.
  var avisados = {};
  function T(key) {
    var l = idiomaActual();
    var v = me(P_TEXTOS + key + "." + l);
    if (typeof v === "string" && v !== "") return v;
    if (!avisados[l + ":" + key]) { avisados[l + ":" + key] = 1; if (window.console) console.warn("[fulltrailer] missing translation: textos." + key + "." + l); }
    return "\u27E6" + l + ":" + key + "\u27E7";
  }

  function setIdioma(l) {
    if (IDIOMAS.indexOf(l) < 0 || l === idiomaActual()) return;
    me.apps.fulltrailer.idioma(l);
    rt.notify();
    var u = new URL(window.location.href);
    u.searchParams.set("lang", l);
    window.history.replaceState(null, "", u.pathname + u.search + u.hash);
  }

  function syncDocumento() {
    var l = idiomaActual();
    document.documentElement.lang = l;
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", T("meta.description"));
  }

  // The initial language: ?lang= when it is one of es, en, ja; otherwise Spanish.
  (function () {
    var q = new URLSearchParams(window.location.search).get("lang");
    var l = q && IDIOMAS.indexOf(q.toLowerCase()) >= 0 ? q.toLowerCase() : IDIOMA_DEFAULT;
    me.apps.fulltrailer.idioma(l);
    if (q !== null && q !== l) { // an unknown ?lang= is corrected in the URL
      var u = new URL(window.location.href);
      u.searchParams.set("lang", l);
      window.history.replaceState(null, "", u.pathname + u.search + u.hash);
    }
  })();

  // ES · EN · JA pills for the top bar: small rounded pills, as on the Encrypted Audiences card.
  function LangPills(p) {
    return h(G.Box, { component: "nav", "aria-label": T("nav.idioma"), sx: { display: "flex", alignItems: "center", gap: 0.75, mr: { xs: 0.5, sm: 1 } } },
      IDIOMAS.map(function (l) {
        var on = l === p.current;
        return h(G.Box, {
          key: l, component: "a", href: "?lang=" + l, lang: l, hrefLang: l, title: me(P_IDIOMAS + l), "data-gui-component": "lang-" + l,
          "aria-current": on ? "true" : undefined,
          onClick: function (e) { e.preventDefault(); setIdioma(l); },
          sx: {
            fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.04em", lineHeight: 1.5, px: "8px", py: "2px", borderRadius: "999px",
            textDecoration: "none", cursor: "pointer", flex: "none",
            color: on ? "background.default" : "text.secondary", bgcolor: on ? "text.primary" : "action.hover",
            "&:visited": { color: on ? "background.default" : "text.secondary" },
            "&:hover": { bgcolor: on ? "text.primary" : "action.selected", color: on ? "background.default" : "text.primary" },
          },
        }, l.toUpperCase());
      }));
  }

  // TopBar without its own brand: GUI.mount adds no React Router, and the TopBar brand is a
  // router Link. Same pattern as neurons-me.github.io: hideBrand + the page's own brand in
  // elementsLeft, as a plain <a href>.
  // The index is "/" or "/index.html"; any other page is a later page.
  function esIndex() {
    return /(^\/|\/index\.html)$/.test(window.location.pathname);
  }

  // Brand: the tractor, with FULLTRAILER beside it as its trailer.
  function Brand() {
    var l = idiomaActual();
    return h(G.Box, {
      component: "a", href: "?lang=" + l, "data-gui-component": "brand",
      sx: { display: "inline-flex", flexDirection: "row", alignItems: "flex-end", gap: "0px", color: "text.primary", textDecoration: "none", whiteSpace: "nowrap", pt: "5px", "&:hover": { textDecoration: "none" } },
    },
      h(G.Box, { component: "img", src: "./fulltrailer-tractor.png", alt: "", "aria-hidden": "true", sx: { height: { xs: 40, sm: 48 }, width: "auto", display: "block", imageRendering: "pixelated" } }),
      h(G.Box, {
        sx: { display: "inline-flex", alignItems: "center", justifyContent: "flex-start", px: 0, height: { xs: 18, sm: 22 }, mb: { xs: "16px", sm: "19px" }, ml: { xs: "-10px", sm: "-12px" }, boxSizing: "border-box", position: "relative", zIndex: 1 },
      },
        h(G.Typography, { component: "span", sx: { fontFamily: '"Avenir Next Condensed", "Arial Narrow", "Helvetica Neue", sans-serif', fontWeight: 800, fontSize: { xs: "1.45rem", sm: "1.75rem" }, lineHeight: 0.8, letterSpacing: "-0.015em", color: "text.primary", textShadow: "1px 1px 0 rgba(139, 154, 163, 0.55)" } }, "FULLTRAILER")));
  }

  function FullTrailerShell(p) {
    var l = idiomaActual();
    // On the index the brand shows once, in the hero; other pages show it in the TopBar.
    var isIndex = esIndex();
    return h(G.Box, { sx: { minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default", color: "text.primary" } },
      h(G.Layout, {
        TopBar: {
          hideBrand: true,
          elementsLeft: isIndex ? [] : [{ type: "action", props: { element: h(Brand) } }],
          // The language pills, then the person's .me QR at the bar's end: .GUI's own CleakerMark (the badge, and on click Cleaker's panel).
          elementsRight: [
            { type: "action", props: { element: h(LangPills, { current: l }) } },
            { type: "action", props: { element: h(CleakerQrMark) } },
          ],
        },
      }, p.children));
  }

  // CleakerMark, as the .GUI pages place it: the corner comes from the person's stored choice
  // (readQrMePosition, default top-right), and the panel opens beside the slot for that corner.
  function CleakerQrMark() {
    var st = React.useState(function () { return G.readQrMePosition ? G.readQrMePosition(undefined, "top-right") : "top-right"; });
    var corner = st[0], setCorner = st[1];
    var slot = typeof G.placeMarks === "function"
      ? G.placeMarks({ identity: corner, bars: { top: true, left: false }, brand: true }).identity
      : "top.end";
    return h(G.CleakerMark, {
      corner: corner,
      slot: slot,
      brand: { label: "FullTrailer" },
      onMoveTo: function (c) { if (G.writeQrMePosition) G.writeQrMePosition(c); setCorner(c); },
    });
  }

  var MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

  // A block of commands or paths: monospace, scrolls sideways instead of wrapping.
  function Code(p) {
    return h(G.Box, {
      component: "pre", "data-gui-node-id": p["data-gui-node-id"],
      sx: { m: 0, my: 1.5, p: 2, border: 1, borderColor: "divider", borderRadius: 1, bgcolor: "action.hover",
        fontFamily: MONO, fontSize: "0.82rem", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre", tabSize: 2 },
    }, p.text);
  }

  // A short note set apart by a rule on its left.
  function Note(p) {
    return h(G.Box, {
      "data-gui-node-id": p["data-gui-node-id"],
      sx: { my: 2, py: 0.5, pl: 2, borderLeft: 3, borderColor: "text.secondary" },
    }, h(G.Typography, { variant: "body2", color: "text.secondary" }, p.text));
  }

  // A row of in-page links.
  function NavLinks(p) {
    return h(G.Box, { "data-gui-node-id": p["data-gui-node-id"], sx: { display: "flex", flexWrap: "wrap", columnGap: 3, rowGap: 1, mt: 3 } },
      p.items.map(function (it) {
        return h(G.Typography, { key: it[0], component: "a", href: it[0], variant: "body2",
          sx: { color: "text.primary", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" } }, it[1]);
      }));
  }

  // A numbered step: number, title, then its content.
  function Step(p) {
    return h(G.Box, { "data-gui-node-id": p["data-gui-node-id"], sx: { display: "grid", gridTemplateColumns: "2rem minmax(0, 1fr)", columnGap: 1, mt: 3, scrollMarginTop: "72px" } },
      h(G.Typography, { variant: "h6", color: "text.secondary", sx: { fontWeight: 700, lineHeight: 1.4 } }, p.n),
      h(G.Box, { sx: { minWidth: 0 } },
        h(G.Typography, { variant: "subtitle1", sx: { fontWeight: 700 } }, p.title),
        p.children));
  }

  // One view of the app: its name and what it is for.
  function ViewCard(p) {
    return h(G.Box, { "data-gui-node-id": p["data-gui-node-id"], sx: { border: 1, borderColor: "divider", borderRadius: 1, p: 2 } },
      h(G.Typography, { variant: "subtitle1", sx: { fontWeight: 700 } }, p.name),
      h(G.Typography, { variant: "body2", color: "text.secondary", sx: { mt: 0.5 } }, p.text));
  }

  var SX_SECTION = { pb: { xs: 5, sm: 7 }, scrollMarginTop: "72px" };
  // Every text comes from .me through T(key); a node's text key is its node id (section and sub: id + ".title").
  var section = function (id, kids) {
    return N("Box", id, { component: "section", id: id, sx: SX_SECTION }, [
      N("Typography", id + ".title", { component: "h2", variant: "h5", sx: { mb: 2, fontWeight: 700 }, children: T(id + ".title") }),
    ].concat(kids));
  };
  var sub = function (id, kids) {
    return N("Box", id, { component: "div", id: id, sx: { mt: 4, scrollMarginTop: "72px" } }, [
      N("Typography", id + ".title", { component: "h3", variant: "h6", sx: { mb: 1, fontWeight: 700 }, children: T(id + ".title") }),
    ].concat(kids));
  };
  var p = function (id) { return N("Typography", id, { variant: "body1", sx: { mt: 1.5, maxWidth: 720 }, children: T(id) }); };
  var li = function (id, count) {
    var items = [];
    for (var i = 0; i < count; i++) items.push(N("Typography", id + "." + i, { component: "li", variant: "body1", sx: { mt: 0.5 }, children: T(id + "." + i) }));
    return N("Box", id, { component: "ul", sx: { m: 0, mt: 1, pl: 3, maxWidth: 720 } }, items);
  };
  var code = function (id) { return N("Code", id, { text: T(id) }); };
  var note = function (id) { return N("Note", id, { text: T(id) }); };
  var step = function (id, n, kids) { return N("Step", id, { n: n, title: T(id + ".title") }, kids); };

  var VISTAS = ["inicio", "unidades", "tractos", "remolques", "dollies", "operadores", "facturas", "maps"];
  var LINKS = ["app", "modelo", "instalar", "uso", "limites"];

  function buildSpec() {
    return N("FullTrailerShell", "page", {}, [
    N("Box", "main", { component: "main", sx: { flex: 1, width: "100%", maxWidth: 960, mx: "auto", px: { xs: 2.5, sm: 4 }, boxSizing: "border-box" } }, [

      // ── Landing ─────────────────────────────────────────────────────────────────────────────────────
      esIndex()
      ? N("Box", "hero", { component: "section", sx: { pt: { xs: 5, sm: 8 }, pb: { xs: 6, sm: 10 }, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" } }, [
        N("Typography", "hero.line", { component: "p", color: "text.secondary", sx: { m: 0, mb: { xs: 2.5, sm: 3.5 }, fontSize: { xs: "0.78rem", sm: "0.9rem" }, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", whiteSpace: "pre-line" }, children: T("hero.line") }),
        N("Box", "hero.brand", { component: "h1", "data-hero-brand": "true", sx: { m: 0, lineHeight: 0, display: "flex", justifyContent: "center" } }, [N("Brand", "hero.brand.mark", {})]),
        N("Typography", "hero.text", { variant: "body1", sx: { mt: { xs: 3, sm: 4 }, maxWidth: 640, fontSize: { xs: "1.05rem", sm: "1.25rem" }, lineHeight: 1.6 }, children: T("hero.text") }),
        N("Box", "hero.links.wrap", { sx: { display: "flex", justifyContent: "center", "& > *": { justifyContent: "center" } } }, [
          N("NavLinks", "hero.links", { items: LINKS.map(function (k) { return ["#" + k, T("hero.links." + k)]; }) }),
        ]),
      ])
      : N("Box", "hero", { component: "section", sx: { pt: { xs: 6, sm: 10 }, pb: { xs: 5, sm: 8 } } }, [
        N("Typography", "hero.title", { component: "h1", variant: "h2", sx: { fontWeight: 700, letterSpacing: "-0.02em" }, children: T("hero.title") }),
        N("Typography", "hero.line", { variant: "h6", color: "text.secondary", sx: { mt: 1.5, fontWeight: 400 }, children: T("hero.line") }),
        p("hero.text"),
        N("NavLinks", "hero.links", { items: LINKS.map(function (k) { return ["#" + k, T("hero.links." + k)]; }) }),
      ]),

      section("app", [
        p("app.text"),
        N("Box", "app.vistas", { sx: { mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 } },
          VISTAS.map(function (v) { return N("ViewCard", "app.vista." + v, { name: T("app.vista." + v + ".name"), text: T("app.vista." + v + ".text") }); })),
      ]),

      section("modelo", [
        p("modelo.text"),
        code("modelo.rutas"),
        p("modelo.zonas"),
        p("modelo.partes"),
        p("modelo.firma"),
      ]),

      // ── Docs ────────────────────────────────────────────────────────────────────────────────────────
      N("Box", "docs", { component: "div", sx: { borderTop: 1, borderColor: "divider", pt: { xs: 5, sm: 7 } } }, [
        N("Typography", "docs.title", { component: "h2", variant: "h4", sx: { fontWeight: 700, letterSpacing: "-0.01em" }, children: T("docs.title") }),
        note("docs.borrador"),
      ]),

      section("instalar", [
        sub("requisitos", [
          li("requisitos.lista", 4),
        ]),
        step("paso1", "1", [
          p("paso1.text"),
          code("paso1.code"),
        ]),
        step("paso2", "2", [
          p("paso2.text"),
          code("paso2.code"),
        ]),
        step("paso3", "3", [
          p("paso3.text"),
          code("paso3.code"),
        ]),
        step("paso4", "4", [
          p("paso4.text"),
          code("paso4.code"),
          p("paso4.text2"),
          code("paso4.env"),
          p("paso4.text3"),
        ]),
        step("paso5", "5", [
          p("paso5.text"),
          code("paso5.code"),
        ]),
        step("paso6", "6", [
          p("paso6.text"),
          code("paso6.code"),
        ]),
        step("paso7", "7", [
          p("paso7.text"),
          code("paso7.code"),
          p("paso7.text2"),
        ]),
      ]),

      section("uso", [
        sub("uso.entrada", [p("uso.entrada.text"), p("uso.entrada.text2"), p("uso.entrada.text3")]),
        sub("uso.inicio", [p("uso.inicio.text")]),
        sub("uso.unidades", [p("uso.unidades.text"), p("uso.unidades.text2")]),
        sub("uso.tractos", [p("uso.tractos.text"), p("uso.tractos.text2")]),
        sub("uso.remolques", [p("uso.remolques.text")]),
        sub("uso.dollies", [p("uso.dollies.text")]),
        sub("uso.operadores", [p("uso.operadores.text"), p("uso.operadores.text2")]),
        sub("uso.facturas", [p("uso.facturas.text"), p("uso.facturas.text2")]),
        sub("uso.maps", [p("uso.maps.text"), p("uso.maps.text2")]),
      ]),

      section("limites", [
        li("limites.lista", 4),
      ]),
      esIndex()
      ? N("Box", "cierre", { component: "section", sx: { borderTop: 1, borderColor: "divider", py: { xs: 6, sm: 9 }, display: "flex", justifyContent: "center", textAlign: "center" } }, [
        N("Typography", "cierre.line", { component: "p", color: "text.secondary", sx: { m: 0, fontSize: { xs: "0.95rem", sm: "1.15rem" }, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", whiteSpace: "pre-line", lineHeight: 1.7 }, children: T("cierre.line") }),
      ])
      : null,
    ]),
    N("Box", "footer", { component: "footer", sx: { borderTop: 1, borderColor: "divider", py: 3, px: { xs: 2.5, sm: 4 } } }, [
      N("Box", "footer.inner", { sx: { maxWidth: 960, mx: "auto" } }, [
        esIndex() ? N("Typography", "footer.line", { component: "p", color: "text.secondary", sx: { m: 0, mb: 0.75, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }, children: T("footer.line") }) : null,
        N("Typography", "footer.text", { variant: "body2", color: "text.secondary", children: T("footer.text") }),
      ]),
    ]),
    ]);
  }

  // One options object, so the registry's components keep their identity across renders.
  var OPTS = {
    me: me,
    runtime: rt,
    gui: Object.assign({}, G, { registry: Object.assign({}, G.Registry, {
      FullTrailerShell: FullTrailerShell, Brand: Brand, Code: Code, Note: Note, NavLinks: NavLinks, Step: Step, ViewCard: ViewCard,
    }) }),
  };

  // Mounting again on the same root re-renders it: React keeps what did not change.
  function render() {
    syncDocumento();
    var handle = A.mount(buildSpec(), root, OPTS);
    if (!window.__fulltrailerHandle) window.__fulltrailerHandle = handle;
  }

  render();
  // The GUI's notifier fires when idioma changes (setIdioma): the page reads the texts again.
  rt.subscribe(P_IDIOMA, render);
  window.__fulltrailer = { me: me, runtime: rt, idioma: idiomaActual, setIdioma: setIdioma, render: render };
})();
