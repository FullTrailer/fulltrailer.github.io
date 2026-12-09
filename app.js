// app.js — FullTrailer home on all.this 3.0.0 (browser bundle, window.AllThis). No build step.
(function () {
  var A = window.AllThis;
  var root = document.getElementById("root");
  if (!A || typeof A.mount !== "function") return; // the <noscript> content is the fallback
  var G = A.gui, h = A.React.createElement, React = A.React;

  // Data lives in .me (the this.me kernel inside all.this 3.0.0): one branch, zonas, with every zona de
  // respuesta and its WGS84 position (lat, lon). Cities: GeoNames cities1000. Terminals / refineries: GeoNames MX.
  var me = A.me.default();
  // Zonas de respuesta (Estado de México: its capital, Toluca)
  me.zonas["Estado de México"].lat(19.28786);        me.zonas["Estado de México"].lon(-99.65324);
  me.zonas["Culiacán (Sinaloa)"].lat(24.80209);      me.zonas["Culiacán (Sinaloa)"].lon(-107.39421);
  me.zonas["Villahermosa (Tabasco)"].lat(17.98625);  me.zonas["Villahermosa (Tabasco)"].lon(-92.93928);
  me.zonas["Puebla"].lat(19.04778);                  me.zonas["Puebla"].lon(-98.20723);
  me.zonas["Mérida (Yucatán)"].lat(20.967);          me.zonas["Mérida (Yucatán)"].lon(-89.62318);
  me.zonas["Zacatecas"].lat(22.76843);               me.zonas["Zacatecas"].lon(-102.58141);
  me.zonas["Córdoba"].lat(18.8842);                  me.zonas["Córdoba"].lon(-96.92559);
  me.zonas["Veracruz (base propia)"].lat(19.18095);  me.zonas["Veracruz (base propia)"].lon(-96.1429);
  me.zonas["Guadalajara (Jalisco)"].lat(20.67738);   me.zonas["Guadalajara (Jalisco)"].lon(-103.34749);
  me.zonas["Monterrey (Nuevo León)"].lat(25.68435);  me.zonas["Monterrey (Nuevo León)"].lon(-100.31721);
  me.zonas["San Luis Potosí"].lat(22.15234);         me.zonas["San Luis Potosí"].lon(-100.97135);
  me.zonas["Aguascalientes"].lat(21.88262);          me.zonas["Aguascalientes"].lon(-102.2843);
  me.zonas["Ciudad Valles"].lat(21.99631);           me.zonas["Ciudad Valles"].lon(-99.01093);
  me.zonas["Cancún"].lat(21.17429);                  me.zonas["Cancún"].lon(-86.84656);
  // From the routes (Villahermosa is "Villahermosa (Tabasco)" above)
  me.zonas["Dos Bocas"].lat(18.43399);               me.zonas["Dos Bocas"].lon(-93.17739);
  me.zonas["Lázaro Cárdenas"].lat(17.96256);         me.zonas["Lázaro Cárdenas"].lon(-102.19887);
  me.zonas["Uruapan"].lat(19.41677);                 me.zonas["Uruapan"].lon(-102.05842);
  me.zonas["Zamora"].lat(19.98404);                  me.zonas["Zamora"].lon(-102.28634);
  me.zonas["Tula"].lat(20.04282);                    me.zonas["Tula"].lon(-99.27982);
  me.zonas["Toluca"].lat(19.28786);                  me.zonas["Toluca"].lon(-99.65324);
  me.zonas["18 de Marzo"].lat(19.46497);             me.zonas["18 de Marzo"].lon(-99.20252);
  me.zonas["Irapuato"].lat(20.671);                  me.zonas["Irapuato"].lon(-101.35577);
  me.zonas["Cuernavaca"].lat(18.9261);               me.zonas["Cuernavaca"].lon(-99.23075);
  me.zonas["Manzanillo"].lat(19.11695);              me.zonas["Manzanillo"].lon(-104.34214);
  me.zonas["Colima"].lat(19.24473);                  me.zonas["Colima"].lon(-103.7127);
  me.zonas["Cadereyta"].lat(25.59051);               me.zonas["Cadereyta"].lon(-100.00095);
  me.zonas["Nuevo Laredo"].lat(27.47629);            me.zonas["Nuevo Laredo"].lon(-99.51639);
  me.zonas["Reynosa"].lat(26.08005);                 me.zonas["Reynosa"].lon(-98.28456);
  me.zonas["Guaymas"].lat(27.91989);                 me.zonas["Guaymas"].lon(-110.89888);
  me.zonas["Ciudad Obregón"].lat(27.48642);          me.zonas["Ciudad Obregón"].lon(-109.94079);
  me.zonas["Querétaro"].lat(20.58806);               me.zonas["Querétaro"].lon(-100.38806);
  me.zonas["Celaya"].lat(20.52181);                  me.zonas["Celaya"].lon(-100.81399);
  me.zonas["Rosarito"].lat(32.36044);                me.zonas["Rosarito"].lon(-117.04645);
  me.zonas["Tijuana"].lat(32.5027);                  me.zonas["Tijuana"].lon(-117.00371);
  me.zonas["Morelia"].lat(19.70078);                 me.zonas["Morelia"].lon(-101.18443);

  // Read back from .me: the transform selector x => x.lat returns { zone name: lat } in definition order.
  function readZonas() {
    var lats = me("zonas[x => x.lat]");
    var lons = me("zonas[x => x.lon]");
    return Object.keys(lats).map(function (name) { return { name: name, lat: lats[name], lon: lons[name] }; });
  }
  var ZONAS = readZonas();

  // Label side per zone on desktop, to keep labels off nearby dots. A zone in LABEL_HIDDEN has no label
  // on the map: its name shows on hover / tap (chip), and in the list below.
  var LABEL_SIDE = {
    "Puebla": "top", "Zacatecas": "top", "San Luis Potosí": "top", "Tula": "top", "Nuevo Laredo": "top", "Querétaro": "top", "Tijuana": "top",
    "Villahermosa (Tabasco)": "bottom", "Córdoba": "bottom", "Cancún": "bottom", "Lázaro Cárdenas": "bottom", "Uruapan": "bottom", "Cuernavaca": "bottom", "Ciudad Obregón": "bottom",
    "Culiacán (Sinaloa)": "left", "Mérida (Yucatán)": "left", "Guadalajara (Jalisco)": "left", "Monterrey (Nuevo León)": "left", "Aguascalientes": "left", "Zamora": "left", "Irapuato": "left", "Manzanillo": "left", "Guaymas": "left", "Rosarito": "left",
    "Veracruz (base propia)": "right", "Ciudad Valles": "right", "Dos Bocas": "right", "Cadereyta": "right", "Reynosa": "right",
  };
  var LABEL_HIDDEN = { "Estado de México": true, "Toluca": true, "18 de Marzo": true, "Celaya": true, "Morelia": true, "Colima": true };

  // Mexico basemap, same frame and equirectangular projection as GUI.OpenStreetMap (mexico-basemap.json,
  // built from geo-countries / Natural Earth country outlines).
  var FRAME = { bbox: { south: 13.8, west: -118.6, north: 33.2, east: -86.4 }, width: 1200, height: 760, pad: 12 };
  var SOURCE = { generator: "fulltrailer.github.io/mexico-basemap (build_mexico_basemap.py)", dataSource: "Natural Earth via datasets/geo-countries", notes: "static SVG basemap · no live tiles" };
  var basemapPromise = null;
  function loadBasemap() {
    if (!basemapPromise) {
      basemapPromise = fetch("./mexico-basemap.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (b) {
        if (!b) return undefined;
        return { layers: [
          { id: "neighbors", kind: "land", paths: b.neighbors },
          { id: "neighbors-border", kind: "custom", paths: b.neighbors, style: { fill: "none", stroke: "var(--gui-osm-road-secondary)", strokeWidth: 1 } },
          { id: "mexico", kind: "land", paths: b.mexico },
          { id: "mexico-border", kind: "custom", paths: b.mexico, style: { fill: "none", stroke: "var(--gui-osm-road-primary)", strokeWidth: 1.4 } },
        ] };
      }).catch(function () { return undefined; });
    }
    return basemapPromise;
  }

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
          // The person's .me QR at the bar's end: .GUI's own CleakerMark (the badge, and on click Cleaker's panel).
          elementsRight: [{ type: "action", props: { element: h(CleakerQrMark) } }],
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

  // Narrow screens (phones): the map is small, so zone labels would pile up. Only the dots show, and the
  // tapped zone's name appears in the chip.
  var NARROW_QUERY = "(max-width: 599.95px)";
  function useNarrow() {
    var st = React.useState(function () { return typeof window.matchMedia === "function" && window.matchMedia(NARROW_QUERY).matches; });
    var narrow = st[0], setNarrow = st[1];
    React.useEffect(function () {
      if (typeof window.matchMedia !== "function") return undefined;
      var mq = window.matchMedia(NARROW_QUERY);
      var on = function () { setNarrow(mq.matches); };
      on();
      if (mq.addEventListener) mq.addEventListener("change", on); else mq.addListener(on);
      return function () { if (mq.removeEventListener) mq.removeEventListener("change", on); else mq.removeListener(on); };
    }, []);
    return narrow;
  }

  // Map + list, both drawn from ZONAS (read from .me). active is the zone under the pointer or tapped,
  // shared so a list item and its dot highlight together.
  function ZonasSection() {
    var st = React.useState(null), active = st[0], setActive = st[1];
    return h(React.Fragment, null,
      h(ZonesMap, { active: active, setActive: setActive }),
      h(ZonesList, { active: active, setActive: setActive }));
  }

  function ZonesMap(p) {
    var s1 = React.useState(undefined), basemap = s1[0], setBasemap = s1[1];
    var active = p.active, setActive = p.setActive;
    var narrow = useNarrow();
    React.useEffect(function () { var live = true; loadBasemap().then(function (b) { if (live) setBasemap(b || null); }); return function () { live = false; }; }, []);

    var OSM = G.OpenStreetMap;
    var markers = ZONAS.map(function (z) {
      var props = { key: "z:" + z.name, lat: z.lat, lon: z.lon, size: 11, tone: "primary", title: z.name,
        style: { cursor: "pointer" },
        onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); setActive(function (prev) { return prev === z.name ? null : z.name; }); } };
      if (active === z.name) props.state = "highlight";
      if (!narrow && !LABEL_HIDDEN[z.name]) {
        props.label = z.name;
        props.labelPlacement = LABEL_SIDE[z.name] || "right";
      }
      return h(G.OpenStreetMapMarker, props);
    });
    // Desktop hover: the marker does not forward pointer events, so read the dot under the pointer here.
    var hovered = React.useRef(null);
    var onPointerMove = function (e) {
      if (e.pointerType !== "mouse") return;
      var g = e.target.closest && e.target.closest(".gui-osm-marker");
      var name = g ? ((g.querySelector("title") || {}).textContent || null) : null;
      if (name === hovered.current) return;
      var prev = hovered.current;
      hovered.current = name;
      if (name !== null) setActive(name);
      else if (prev !== null) setActive(function (cur) { return cur === prev ? null : cur; });
    };
    var onPointerLeave = function (e) {
      if (e.pointerType !== "mouse" || hovered.current === null) return;
      var prev = hovered.current;
      hovered.current = null;
      setActive(function (cur) { return cur === prev ? null : cur; });
    };
    // Chip, bottom-left: the zone under the pointer (desktop) or tapped (desktop, list and phones).
    var chip = active !== null ? h(OSM.Chip, { key: "chip", position: "bottom-left", label: "Zona", value: active }) : null;

    return h(G.Box, { onPointerMove: onPointerMove, onPointerLeave: onPointerLeave, "data-gui-node-id": "zonas.mapa", sx: { position: "relative", width: "100%", aspectRatio: (FRAME.width / FRAME.height) + " / 1", border: 1, borderColor: "divider", borderRadius: 1, overflow: "hidden" } },
      h(OSM, Object.assign({}, FRAME, {
        basemap: basemap || undefined,
        background: "var(--gui-osm-water-area)",
        source: SOURCE,
        ariaLabel: "Mapa de México con las zonas de respuesta de FullTrailer",
        attribution: { position: "bottom-right" },
        markerScale: "screen",
        zoomPan: false,
      }), markers.concat([
        h(OSM.Legend, { key: "legend", position: "top-right", width: 150, hideBelow: 600, items: [
          { id: "zona", label: "Zona de respuesta", tone: "primary", swatch: "dot" },
        ] }),
        chip,
      ])));
  }

  // The v1 list: a grid of names with a divider under each, read from the same .me branch.
  function ZonesList(p) {
    var active = p.active, setActive = p.setActive;
    return h(G.Box, { component: "ul", "data-gui-node-id": "zonas.lista", sx: {
      listStyle: "none", m: 0, mt: 3, p: 0,
      display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, columnGap: 4,
    } }, ZONAS.map(function (z) {
      var on = active === z.name;
      return h(G.Box, { component: "li", key: z.name, "data-zona": z.name,
        onPointerEnter: function (e) { if (e.pointerType === "mouse") setActive(z.name); },
        onPointerLeave: function (e) { if (e.pointerType === "mouse") setActive(function (prev) { return prev === z.name ? null : prev; }); },
        sx: { py: 1.25, borderBottom: 1, borderColor: on ? "text.primary" : "divider" } },
        h(G.Typography, { variant: "body1", sx: { fontWeight: on ? 700 : 400 } }, z.name));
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
        N("ZonasSection", "zonas.contenido"),
      ]),
    ]),
    N("Box", "footer", { component: "footer", sx: { borderTop: 1, borderColor: "divider", py: 3, px: { xs: 2.5, sm: 4 } } }, [
      N("Box", "footer.inner", { sx: { maxWidth: 960, mx: "auto" } }, [
        N("Typography", "footer.text", { variant: "body2", color: "text.secondary", children: "FullTrailer · Veracruz, México" }),
      ]),
    ]),
  ]);

  window.__fulltrailerHandle = A.mount(spec, root, {
    gui: Object.assign({}, G, { registry: Object.assign({}, G.Registry, { FullTrailerShell: FullTrailerShell, ZonasSection: ZonasSection }) }),
  });
})();
