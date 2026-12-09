// app.js — FullTrailer home on all.this 3.0.0 (browser bundle, window.AllThis). No build step.
(function () {
  var A = window.AllThis;
  var root = document.getElementById("root");
  if (!A || typeof A.mount !== "function") return; // the <noscript> content is the fallback
  var G = A.gui, h = A.React.createElement;

  var ZONES = [
    "Estado de México",
    "Culiacán (Sinaloa)",
    "Villahermosa (Tabasco)",
    "Puebla",
    "Mérida (Yucatán)",
    "Zacatecas",
    "Córdoba",
    "Veracruz (base propia)",
    "Guadalajara (Jalisco)",
    "Monterrey (Nuevo León)",
    "San Luis Potosí",
    "Aguascalientes",
    "Ciudad Valles",
    "Dos Bocas – Villahermosa",
    "Lázaro Cárdenas – Uruapan / Zamora",
    "Tula – Toluca",
    "18 de Marzo – Toluca",
    "Irapuato – Aguascalientes",
    "18 de Marzo – Cuernavaca",
    "Manzanillo – Colima",
    "Cadereyta – Nuevo Laredo / Reynosa",
    "Guaymas – Ciudad Obregón",
    "Querétaro – Celaya",
    "Tula – Cuernavaca",
    "Rosarito – Tijuana",
    "Morelia – Uruapan",
    "Cancún",
  ];

  var N = function (type, id, props, children) {
    var p = Object.assign({}, props || {});
    if (id) p["data-gui-node-id"] = id;
    var node = { type: type, props: p };
    if (children) node.children = children;
    return node;
  };

  // TopBar without its own brand: GUI.mount adds no React Router, and the TopBar brand is a
  // router Link. Same pattern as neurons-me.github.io: hideBrand + the page's own brand in
  // elementsLeft, as a plain <a href>. (GUI's SiteBrand is not used: without a logo it draws the
  // initial "F" as a mark, and in the narrow left cell it hides the label.)
  function FullTrailerShell(p) {
    var brand = h(G.Typography, {
      component: "a", href: "./", "data-gui-component": "brand", underline: "none",
      sx: { fontWeight: 700, fontSize: "0.95rem", lineHeight: 1, color: "text.primary", textDecoration: "none", whiteSpace: "nowrap" },
    }, "FullTrailer");
    return h(G.Box, { sx: { minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default", color: "text.primary" } },
      h(G.Layout, {
        TopBar: {
          hideBrand: true,
          elementsLeft: [{ type: "action", props: { element: brand } }],
        },
      }, p.children));
  }

  function Zones() {
    return h(G.Box, { component: "ul", "data-gui-node-id": "zonas.lista", sx: {
      listStyle: "none", m: 0, p: 0,
      display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, columnGap: 4,
    } }, ZONES.map(function (z) {
      return h(G.Box, { component: "li", key: z, sx: { py: 1.25, borderBottom: 1, borderColor: "divider" } },
        h(G.Typography, { variant: "body1" }, z));
    }));
  }

  var spec = N("FullTrailerShell", "page", {}, [
    N("Box", "main", { component: "main", sx: { flex: 1, width: "100%", maxWidth: 960, mx: "auto", px: { xs: 2.5, sm: 4 }, boxSizing: "border-box" } }, [
      N("Box", "hero", { component: "section", sx: { pt: { xs: 6, sm: 10 }, pb: { xs: 5, sm: 8 } } }, [
        N("Typography", "hero.title", { component: "h1", variant: "h2", sx: { fontWeight: 700, letterSpacing: "-0.02em" }, children: "FullTrailer" }),
        N("Typography", "hero.line", { variant: "h6", color: "text.secondary", sx: { mt: 1.5, fontWeight: 400 }, children: "Logística y mantenimiento de flota" }),
      ]),
      N("Box", "zonas", { component: "section", sx: { pb: { xs: 6, sm: 8 } } }, [
        N("Typography", "zonas.title", { component: "h2", variant: "h5", sx: { mb: 2 }, children: "Zonas de respuesta" }),
        N("Zones", "zonas.list"),
      ]),
    ]),
    N("Box", "footer", { component: "footer", sx: { borderTop: 1, borderColor: "divider", py: 3, px: { xs: 2.5, sm: 4 } } }, [
      N("Box", "footer.inner", { sx: { maxWidth: 960, mx: "auto" } }, [
        N("Typography", "footer.text", { variant: "body2", color: "text.secondary", children: "FullTrailer · Veracruz, México" }),
      ]),
    ]),
  ]);

  window.__fulltrailerHandle = A.mount(spec, root, {
    gui: Object.assign({}, G, { registry: Object.assign({}, G.Registry, { FullTrailerShell: FullTrailerShell, Zones: Zones }) }),
  });
})();
