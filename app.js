// app.js — FullTrailer home on all.this 3.0.0 (browser bundle, window.AllThis). No build step.
(function () {
  var A = window.AllThis;
  var root = document.getElementById("root");
  if (!A || typeof A.mount !== "function") return; // the <noscript> content is the fallback
  var G = A.gui, h = A.React.createElement, React = A.React;

  // Places, WGS84 (lat, lon). Cities: GeoNames cities1000. Terminals / refineries: GeoNames MX (OILT / OILR / PPLX).
  var PLACES = {
    // Zonas de respuesta (Estado de México: its capital, Toluca)
    "Estado de México": [19.28786, -99.65324],
    "Culiacán (Sinaloa)": [24.80209, -107.39421],
    "Villahermosa (Tabasco)": [17.98625, -92.93928],
    "Puebla": [19.04778, -98.20723],
    "Mérida (Yucatán)": [20.967, -89.62318],
    "Zacatecas": [22.76843, -102.58141],
    "Córdoba": [18.8842, -96.92559],
    "Veracruz (base propia)": [19.18095, -96.1429],
    "Guadalajara (Jalisco)": [20.67738, -103.34749],
    "Monterrey (Nuevo León)": [25.68435, -100.31721],
    "San Luis Potosí": [22.15234, -100.97135],
    "Aguascalientes": [21.88262, -102.2843],
    "Ciudad Valles": [21.99631, -99.01093],
    "Cancún": [21.17429, -86.84656],
    // Route endpoints
    "Dos Bocas": [18.43399, -93.17739],
    "Villahermosa": [17.98625, -92.93928],
    "Lázaro Cárdenas": [17.96256, -102.19887],
    "Uruapan": [19.41677, -102.05842],
    "Zamora": [19.98404, -102.28634],
    "Tula": [20.04282, -99.27982],
    "Toluca": [19.28786, -99.65324],
    "18 de Marzo": [19.46497, -99.20252],
    "Irapuato": [20.671, -101.35577],
    "Cuernavaca": [18.9261, -99.23075],
    "Manzanillo": [19.11695, -104.34214],
    "Colima": [19.24473, -103.7127],
    "Cadereyta": [25.59051, -100.00095],
    "Nuevo Laredo": [27.47629, -99.51639],
    "Reynosa": [26.08005, -98.28456],
    "Guaymas": [27.91989, -110.89888],
    "Ciudad Obregón": [27.48642, -109.94079],
    "Querétaro": [20.58806, -100.38806],
    "Celaya": [20.52181, -100.81399],
    "Rosarito": [32.36044, -117.04645],
    "Tijuana": [32.5027, -117.00371],
    "Morelia": [19.70078, -101.18443],
  };

  var ZONES = [
    "Estado de México", "Culiacán (Sinaloa)", "Villahermosa (Tabasco)", "Puebla", "Mérida (Yucatán)", "Zacatecas",
    "Córdoba", "Veracruz (base propia)", "Guadalajara (Jalisco)", "Monterrey (Nuevo León)", "San Luis Potosí",
    "Aguascalientes", "Ciudad Valles", "Cancún",
  ];

  // Each route: name + the segments drawn for it (a route with two destinations has two segments).
  var ROUTES = [
    { name: "Dos Bocas – Villahermosa", legs: [["Dos Bocas", "Villahermosa"]] },
    { name: "Lázaro Cárdenas – Uruapan / Zamora", legs: [["Lázaro Cárdenas", "Uruapan"], ["Lázaro Cárdenas", "Zamora"]] },
    { name: "Tula – Toluca", legs: [["Tula", "Toluca"]] },
    { name: "18 de Marzo – Toluca", legs: [["18 de Marzo", "Toluca"]] },
    { name: "Irapuato – Aguascalientes", legs: [["Irapuato", "Aguascalientes"]] },
    { name: "18 de Marzo – Cuernavaca", legs: [["18 de Marzo", "Cuernavaca"]] },
    { name: "Manzanillo – Colima", legs: [["Manzanillo", "Colima"]] },
    { name: "Cadereyta – Nuevo Laredo / Reynosa", legs: [["Cadereyta", "Nuevo Laredo"], ["Cadereyta", "Reynosa"]] },
    { name: "Guaymas – Ciudad Obregón", legs: [["Guaymas", "Ciudad Obregón"]] },
    { name: "Querétaro – Celaya", legs: [["Querétaro", "Celaya"]] },
    { name: "Tula – Cuernavaca", legs: [["Tula", "Cuernavaca"]] },
    { name: "Rosarito – Tijuana", legs: [["Rosarito", "Tijuana"]] },
    { name: "Morelia – Uruapan", legs: [["Morelia", "Uruapan"]] },
  ];

  // Label side per place, to keep labels off nearby points and lines.
  var LABEL_SIDE = {
    "Estado de México": "left", "Toluca": "bottom", "18 de Marzo": "right", "Tula": "top", "Cuernavaca": "bottom",
    "Puebla": "bottom", "Querétaro": "top", "Celaya": "left", "Irapuato": "left", "Morelia": "left",
    "Uruapan": "bottom", "Zamora": "top", "Lázaro Cárdenas": "bottom", "Manzanillo": "left", "Colima": "right",
    "Guadalajara (Jalisco)": "left", "Aguascalientes": "top", "Zacatecas": "left", "San Luis Potosí": "left",
    "Ciudad Valles": "right", "Córdoba": "bottom", "Veracruz (base propia)": "right", "Dos Bocas": "top",
    "Villahermosa (Tabasco)": "bottom", "Villahermosa": "bottom", "Monterrey (Nuevo León)": "left", "Cadereyta": "right",
    "Nuevo Laredo": "top", "Reynosa": "right", "Guaymas": "left", "Ciudad Obregón": "bottom",
    "Rosarito": "left", "Tijuana": "top", "Culiacán (Sinaloa)": "left", "Mérida (Yucatán)": "top", "Cancún": "left",
  };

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
        },
      }, p.children));
  }

  // Route lines in the map's own pixel space (Veracruz.Port draws its flow edges the same way:
  // page SVG inside GUI.OpenStreetMap). Hover (mouse) or tap shows the route name in the chip.
  function RouteLines(p) {
    var map = G.useOpenStreetMap();
    var active = p.active, setActive = p.setActive, setPinned = p.setPinned;
    return h("g", { id: "rutas" }, ROUTES.map(function (r, i) {
      var on = active === i;
      var d = r.legs.map(function (leg) {
        var a = map.project(PLACES[leg[0]][0], PLACES[leg[0]][1]);
        var b = map.project(PLACES[leg[1]][0], PLACES[leg[1]][1]);
        return "M" + a.x.toFixed(1) + "," + a.y.toFixed(1) + " L" + b.x.toFixed(1) + "," + b.y.toFixed(1);
      }).join(" ");
      var handlers = {
        onPointerEnter: function (e) { if (e.pointerType === "mouse") setActive(i); },
        onPointerLeave: function (e) { if (e.pointerType === "mouse") setActive(null); },
        onClick: function (e) { e.stopPropagation(); setPinned(function (prev) { return prev === i ? null : i; }); setActive(i); },
      };
      return h("g", Object.assign({ key: r.name, "data-route": r.name, style: { cursor: "pointer" } }, handlers),
        h("path", { d: d, fill: "none", stroke: "transparent", strokeWidth: 16, strokeLinecap: "round", pointerEvents: "stroke" }),
        h("path", { d: d, fill: "none", stroke: on ? "var(--gui-osm-tone-primary)" : "var(--gui-osm-tone-secondary, var(--gui-osm-label))",
          strokeOpacity: on ? 1 : 0.75, strokeWidth: on ? 4 : 2.4, strokeLinecap: "round", pointerEvents: "none" },
          h("title", null, r.name)));
    }));
  }

  function ZonesMap() {
    var s1 = React.useState(undefined), basemap = s1[0], setBasemap = s1[1];
    var s2 = React.useState(null), hover = s2[0], setHover = s2[1];
    var s3 = React.useState(null), pinned = s3[0], setPinned = s3[1];
    React.useEffect(function () { var live = true; loadBasemap().then(function (b) { if (live) setBasemap(b || null); }); return function () { live = false; }; }, []);
    var shown = hover !== null ? hover : pinned;

    // Endpoint dots for route places that are not already a zone / Cancún point.
    var zoneSet = {};
    ZONES.forEach(function (z) { zoneSet[z] = true; });
    var zoneCoords = {};
    ZONES.forEach(function (z) { zoneCoords[PLACES[z].join(",")] = true; });
    // Only the zone / Cancún points carry labels. Route endpoints stay unlabelled so the map reads
    // on a phone too; the route name shows on hover / tap.
    var endpoints = [];
    ROUTES.forEach(function (r) { r.legs.forEach(function (leg) { leg.forEach(function (name) {
      if (endpoints.indexOf(name) < 0 && !zoneSet[name] && !zoneCoords[PLACES[name].join(",")]) endpoints.push(name);
    }); }); });

    var OSM = G.OpenStreetMap;
    var markers = [];
    endpoints.forEach(function (name) {
      markers.push(h(G.OpenStreetMapMarker, { key: "e:" + name, lat: PLACES[name][0], lon: PLACES[name][1], size: 7, tone: "secondary",
        title: name }));
    });
    ZONES.forEach(function (name) {
      markers.push(h(G.OpenStreetMapMarker, { key: "z:" + name, lat: PLACES[name][0], lon: PLACES[name][1], size: 11, tone: "primary",
        label: name, labelPlacement: LABEL_SIDE[name] || "right" }));
    });

    return h(G.Box, { "data-gui-node-id": "zonas.mapa", sx: { position: "relative", width: "100%", aspectRatio: (FRAME.width / FRAME.height) + " / 1", border: 1, borderColor: "divider", borderRadius: 1, overflow: "hidden" } },
      h(OSM, Object.assign({}, FRAME, {
        basemap: basemap || undefined,
        background: "var(--gui-osm-water-area)",
        source: SOURCE,
        ariaLabel: "Mapa de México con las zonas de respuesta y las rutas de FullTrailer",
        attribution: { position: "bottom-right" },
        markerScale: "screen",
        zoomPan: false,
      }), [
        ].concat(markers, [
        // Route lines above the markers, so short routes between close cities stay hoverable / tappable.
        h(RouteLines, { key: "rutas", active: shown, setActive: setHover, setPinned: setPinned }),
        h(OSM.Legend, { key: "legend", position: "top-right", width: 150, hideBelow: 600, items: [
          { id: "zona", label: "Zona de respuesta", tone: "primary", swatch: "dot" },
          { id: "ruta", label: "Ruta", tone: "secondary", swatch: "line" },
        ] }),
        shown !== null ? h(OSM.Chip, { key: "route", position: "bottom-left", label: "Ruta", value: ROUTES[shown].name }) : null,
      ])));
  }

  var spec = N("FullTrailerShell", "page", {}, [
    N("Box", "main", { component: "main", sx: { flex: 1, width: "100%", maxWidth: 960, mx: "auto", px: { xs: 2.5, sm: 4 }, boxSizing: "border-box" } }, [
      N("Box", "hero", { component: "section", sx: { pt: { xs: 6, sm: 10 }, pb: { xs: 5, sm: 8 } } }, [
        N("Typography", "hero.title", { component: "h1", variant: "h2", sx: { fontWeight: 700, letterSpacing: "-0.02em" }, children: "FullTrailer" }),
        N("Typography", "hero.line", { variant: "h6", color: "text.secondary", sx: { mt: 1.5, fontWeight: 400 }, children: "Logística y mantenimiento de flota" }),
      ]),
      N("Box", "zonas", { component: "section", sx: { pb: { xs: 6, sm: 8 } } }, [
        N("Typography", "zonas.title", { component: "h2", variant: "h5", sx: { mb: 2 }, children: "Zonas de respuesta" }),
        N("ZonesMap", "zonas.mapa"),
      ]),
    ]),
    N("Box", "footer", { component: "footer", sx: { borderTop: 1, borderColor: "divider", py: 3, px: { xs: 2.5, sm: 4 } } }, [
      N("Box", "footer.inner", { sx: { maxWidth: 960, mx: "auto" } }, [
        N("Typography", "footer.text", { variant: "body2", color: "text.secondary", children: "FullTrailer · Veracruz, México" }),
      ]),
    ]),
  ]);

  window.__fulltrailerHandle = A.mount(spec, root, {
    gui: Object.assign({}, G, { registry: Object.assign({}, G.Registry, { FullTrailerShell: FullTrailerShell, ZonesMap: ZonesMap }) }),
  });
})();
