// textos.js — FullTrailer landing: every visible text modeled in .me (this.me kernel).
//
//   me.apps.fulltrailer.textos[<key>].es("…")   the key is the node id in app.js; the same key for every language
//   me.apps.fulltrailer.textos[<key>].en("…")
//   me.apps.fulltrailer.textos[<key>].ja("…")
//   me.apps.fulltrailer.idiomas.<es|en|ja>      the name of each language, in that language
//   me.apps.fulltrailer.idioma("es")             the language the page reads (set by app.js: ?lang= or es)
//
// No language has primacy: the language is only a read filter. A key without a leaf for the chosen
// language is shown marked by app.js, never filled in with another language.
// Commands, file names, env variable names, .me paths and place names are not translated.
(function () {
  var M = window.Me;
  if (!M || typeof M.default !== "function") return; // the <noscript> content is the fallback
  var me = M.default();
  var textos = me.apps.fulltrailer.textos;
  function t(key, es, en, ja) {
    textos[key].es(es);
    textos[key].en(en);
    textos[key].ja(ja);
  }

  t("hero.title",
    "FullTrailer",
    "FullTrailer",
    "FullTrailer");
  t("hero.line",
    "Llevar la logística hacia lo algorítmico.",
    "Making Logistics Go Algorithmic.",
    "物流を\nアルゴリズムへ\n運んでいく");
  t("hero.text",
    "Aplicación web para llevar el catálogo y la operación de una flota de carga: tractos, remolques, dollies, operadores, facturas y zonas de respuesta. Los datos viven en .me y se entra con una identidad .me.",
    "A web app to manage the operations of a cargo fleet: tractors, trailers, dollies, drivers, invoices, routes and more.",
    "貨物フリートのカタログと運用を管理するWebアプリです。トラクター、トレーラー、ドーリー、運転手、請求書、対応ゾーンを扱います。データは .me に保存され、.me のアイデンティティでログインします。");
  t("hero.links.app",
    "La app",
    "The app",
    "アプリ");
  t("hero.links.modelo",
    "Cómo se modela",
    "How it is modeled",
    "モデル化のしくみ");
  t("hero.links.instalar",
    "Instalar",
    "Install",
    "インストール");
  t("hero.links.uso",
    "Usar cada vista",
    "Using each view",
    "各ビューの使い方");
  t("hero.links.limites",
    "Límites",
    "Limits",
    "制限");
  t("app.title",
    "La app",
    "The app",
    "アプリ");
  t("app.text",
    "FullTrailer está hecha con React y Vite sobre this.gui y el kernel this.me. Todo lo que muestra se lee de .me, bajo el namespace apps.fulltrailer, y todo lo que se captura se escribe ahí. Un monad guarda los datos y valida la identidad de quien escribe.",
    "FullTrailer is built with React and Vite on top of this.gui and the this.me kernel. Everything it shows is read from .me, under the apps.fulltrailer namespace, and everything entered is written there. A monad stores the data and validates the identity of whoever writes.",
    "FullTrailer は、this.gui と this.me カーネルの上に React と Vite で作られています。表示する内容はすべて apps.fulltrailer ネームスペースの .me から読み込まれ、入力した内容もそこに書き込まれます。monad がデータを保存し、書き込む人のアイデンティティを検証します。");
  t("app.vista.inicio.text",
    "Pantalla de bienvenida. Muestra cuántas unidades hay configuradas y lleva a Unidades.",
    "Welcome screen. Shows how many units are configured and links to Unidades.",
    "ウェルカム画面です。設定済みのユニット数を表示し、Unidades に移動します。");
  t("app.vista.inicio.name",
    "Inicio",
    "Inicio (Home)",
    "Inicio（ホーム）");
  t("app.vista.unidades.text",
    "Arma el conjunto de cada unidad: tracto, remolque o remolques, dolly y operador.",
    "Builds each unit's set: tractor, trailer or trailers, dolly and driver.",
    "各ユニットの編成を組みます：トラクター、トレーラー（複数可）、ドーリー、運転手。");
  t("app.vista.unidades.name",
    "Unidades",
    "Unidades (Units)",
    "Unidades（ユニット）");
  t("app.vista.tractos.text",
    "Catálogo de tractos, su configuración y el nivel de combustible que reporta el GPS.",
    "Tractor catalog, their configuration and the fuel level reported by GPS.",
    "トラクターのカタログ、構成、GPSが報告する燃料レベル。");
  t("app.vista.tractos.name",
    "Tractos",
    "Tractos (Tractors)",
    "Tractos（トラクター）");
  t("app.vista.remolques.text",
    "Catálogo de remolques por tipo de caja.",
    "Trailer catalog by box type.",
    "荷台タイプ別のトレーラーカタログ。");
  t("app.vista.remolques.name",
    "Remolques",
    "Remolques (Trailers)",
    "Remolques（トレーラー）");
  t("app.vista.dollies.text",
    "Catálogo de dollies.",
    "Dolly catalog.",
    "ドーリーのカタログ。");
  t("app.vista.dollies.name",
    "Dollies",
    "Dollies",
    "Dollies（ドーリー）");
  t("app.vista.operadores.text",
    "Operadores con licencia, base y foto.",
    "Drivers with license, base and photo.",
    "免許、拠点、写真付きの運転手。");
  t("app.vista.operadores.name",
    "Operadores",
    "Operadores (Drivers)",
    "Operadores（運転手）");
  t("app.vista.facturas.text",
    "Captura de kilómetros y tarifa por unidad facturable, con subtotal, IVA y total.",
    "Kilometers and rate entry per billable unit, with subtotal, VAT and total.",
    "請求対象のユニットごとの走行距離と料金の入力。小計、IVA（付加価値税）、合計付き。");
  t("app.vista.facturas.name",
    "Facturas",
    "Facturas (Invoices)",
    "Facturas（請求書）");
  t("app.vista.maps.text",
    "Zonas de respuesta sobre el mapa de México, leídas de .me.",
    "Response zones on the map of Mexico, read from .me.",
    "メキシコの地図上の対応ゾーン。.me から読み込みます。");
  t("app.vista.maps.name",
    "Maps",
    "Maps",
    "Maps");
  t("modelo.title",
    "Cómo se modela en .me",
    "How it is modeled in .me",
    ".me でのモデル化のしくみ");
  t("modelo.text",
    "Cada vista es un conjunto de rutas en .me. Una ruta se lee y se escribe igual, y la vista se actualiza sola cuando cambia.",
    "Each view is a set of paths in .me. A path is read and written the same way, and the view updates by itself when it changes.",
    "各ビューは .me のパスの集まりです。パスは同じ方法で読み書きでき、変更されるとビューは自動で更新されます。");
  t("modelo.rutas",
    "apps.fulltrailer.tractos.records        lista de tractos\napps.fulltrailer.remolques.records      lista de remolques\napps.fulltrailer.dollies.records        lista de dollies\napps.fulltrailer.operadores.records     lista de operadores\napps.fulltrailer.facturas.records       captura de cada factura, por folio\napps.fulltrailer.unidades.units         unidades configuradas\napps.fulltrailer.maps.<lugar>.lat       un lugar: latitud (y .lon, longitud)\napps.fulltrailer.zonas.<zona>.map       una zona apunta al nombre de su lugar\napps.fulltrailer.seleccion.zona         la zona abierta en Maps",
    "apps.fulltrailer.tractos.records        list of tractors\napps.fulltrailer.remolques.records      list of trailers\napps.fulltrailer.dollies.records        list of dollies\napps.fulltrailer.operadores.records     list of drivers\napps.fulltrailer.facturas.records       each invoice's entry, by folio\napps.fulltrailer.unidades.units         configured units\napps.fulltrailer.maps.<lugar>.lat       one place: latitude (and .lon, longitude)\napps.fulltrailer.zonas.<zona>.map       a zone points to the name of its place\napps.fulltrailer.seleccion.zona         the zone open in Maps",
    "apps.fulltrailer.tractos.records        トラクターの一覧\napps.fulltrailer.remolques.records      トレーラーの一覧\napps.fulltrailer.dollies.records        ドーリーの一覧\napps.fulltrailer.operadores.records     運転手の一覧\napps.fulltrailer.facturas.records       請求書ごとの入力内容（フォリオ別）\napps.fulltrailer.unidades.units         設定済みのユニット\napps.fulltrailer.maps.<lugar>.lat       1つの場所：緯度（.lon は経度）\napps.fulltrailer.zonas.<zona>.map       ゾーンは場所の名前を指す\napps.fulltrailer.seleccion.zona         Maps で開いているゾーン");
  t("modelo.zonas",
    "Una zona de respuesta apunta a un lugar por su nombre, y un lugar puede servir a más de una zona. El nombre de cada lista se guarda en un solo valor (indices.maps, indices.zonas).",
    "A response zone points to a place by its name, and a place can serve more than one zone. The names in each list are kept in a single value (indices.maps, indices.zonas).",
    "対応ゾーンは名前で場所を指し、1つの場所が複数のゾーンに対応できます。各リストの名前は1つの値にまとめて保存されます（indices.maps、indices.zonas）。");
  t("modelo.partes",
    "Una lista que no cabe en una escritura se guarda en partes (seed.0, seed.1, … y seed.count al final), para quedar bajo el límite de petición del monad.",
    "A list that does not fit in one write is stored in parts (seed.0, seed.1, … and seed.count at the end), to stay under the monad's request limit.",
    "1回の書き込みに収まらないリストは、monad のリクエスト上限を超えないよう、分割して保存されます（seed.0、seed.1、…、最後に seed.count）。");
  t("modelo.firma",
    "Cada escritura va firmada con la identidad de quien entró. El monad rechaza las que no lo están.",
    "Every write is signed with the identity of whoever signed in. The monad rejects the ones that are not.",
    "書き込みはすべて、ログインした人のアイデンティティで署名されます。署名のない書き込みは monad が拒否します。");
  t("docs.title",
    "Documentación",
    "Documentation",
    "ドキュメント");
  t("docs.borrador",
    "Borrador. El repositorio de la app todavía es privado, así que estos pasos describen cómo se instalaría una vez publicado. Salen de los archivos del repositorio (package.json, monad/run.sh, monad/.env.example) y aún no se han probado de punta a punta en una máquina limpia.",
    "Draft. The app's repository is still private, so these steps describe how it would be installed once published. They come from the repository files (package.json, monad/run.sh, monad/.env.example) and have not yet been tested end to end on a clean machine.",
    "下書きです。アプリのリポジトリはまだ非公開のため、以下の手順は公開後のインストール方法を説明したものです。リポジトリのファイル（package.json、monad/run.sh、monad/.env.example）をもとにしており、まだクリーンなマシンで最初から最後まで試してはいません。");
  t("instalar.title",
    "Instalar y ejecutar",
    "Install and run",
    "インストールと実行");
  t("requisitos.title",
    "Requisitos",
    "Requirements",
    "必要なもの");
  t("requisitos.lista.0",
    "Node.js y npm. El repositorio no fija una versión: usa una reciente.",
    "Node.js and npm. The repository does not pin a version: use a recent one.",
    "Node.js と npm。リポジトリはバージョンを固定していないため、新しいものを使ってください。");
  t("requisitos.lista.1",
    "git y openssl.",
    "git and openssl.",
    "git と openssl。");
  t("requisitos.lista.2",
    "bash, porque monad/run.sh es un script de bash (macOS o Linux).",
    "bash, because monad/run.sh is a bash script (macOS or Linux).",
    "bash。monad/run.sh は bash スクリプトのためです（macOS または Linux）。");
  t("requisitos.lista.3",
    "Un checkout de all.this junto a la app: package.json y monad/run.sh lo buscan en ../../../all.this.",
    "A checkout of all.this next to the app: package.json and monad/run.sh look for it at ../../../all.this.",
    "アプリと並べて置いた all.this のチェックアウト。package.json と monad/run.sh は ../../../all.this を参照します。");
  t("paso1.title",
    "Clonar all.this y la app, lado a lado",
    "Clone all.this and the app, side by side",
    "all.this とアプリを並べてクローンする");
  t("paso1.text",
    "La estructura importa: la app queda en apps/FullTrailer y all.this en la carpeta de arriba. Solo hacen falta dos submódulos de all.this, el GUI y el monad.",
    "The layout matters: the app goes in apps/FullTrailer and all.this in the folder above. Only two all.this submodules are needed, the GUI and the monad.",
    "フォルダ構成が重要です。アプリは apps/FullTrailer に、all.this は1つ上のフォルダに置きます。all.this のサブモジュールは GUI と monad の2つだけ必要です。");
  t("paso1.code",
    "mkdir -p ~/Neuroverse/apps\ncd ~/Neuroverse\ngit clone https://github.com/neurons-me/all.this.git\ngit -C all.this submodule update --init packages/GUI modules/monad\ngit clone https://github.com/FullTrailer/FullTrailer.git apps/FullTrailer",
    "mkdir -p ~/Neuroverse/apps\ncd ~/Neuroverse\ngit clone https://github.com/neurons-me/all.this.git\ngit -C all.this submodule update --init packages/GUI modules/monad\ngit clone https://github.com/FullTrailer/FullTrailer.git apps/FullTrailer",
    "mkdir -p ~/Neuroverse/apps\ncd ~/Neuroverse\ngit clone https://github.com/neurons-me/all.this.git\ngit -C all.this submodule update --init packages/GUI modules/monad\ngit clone https://github.com/FullTrailer/FullTrailer.git apps/FullTrailer");
  t("paso2.title",
    "Compilar this.gui",
    "Build this.gui",
    "this.gui をビルドする");
  t("paso2.text",
    "app/package.json declara this.gui como la carpeta local ../../../all.this/packages/GUI/Typescript, y su carpeta dist no viene en git. Hay que compilarla antes de instalar la app.",
    "app/package.json declares this.gui as the local folder ../../../all.this/packages/GUI/Typescript, and its dist folder is not in git. It has to be built before installing the app.",
    "app/package.json は this.gui をローカルフォルダ ../../../all.this/packages/GUI/Typescript として宣言しており、その dist フォルダは git に含まれていません。アプリをインストールする前にビルドする必要があります。");
  t("paso2.code",
    "cd ~/Neuroverse/all.this/packages/GUI/Typescript\nnpm install\nnpm run build",
    "cd ~/Neuroverse/all.this/packages/GUI/Typescript\nnpm install\nnpm run build",
    "cd ~/Neuroverse/all.this/packages/GUI/Typescript\nnpm install\nnpm run build");
  t("paso3.title",
    "Instalar dependencias",
    "Install dependencies",
    "依存パッケージをインストールする");
  t("paso3.text",
    "Cuatro instalaciones: la raíz (concurrently), la app, el servidor de apoyo y el monad.",
    "Four installs: the root (concurrently), the app, the support server and the monad.",
    "インストールは4回です：ルート（concurrently）、アプリ、サポートサーバー、monad。");
  t("paso3.code",
    "cd ~/Neuroverse/apps/FullTrailer\nnpm install\nnpm install --prefix app\nnpm install --prefix server\nnpm install --prefix ../../all.this/modules/monad/Typescript",
    "cd ~/Neuroverse/apps/FullTrailer\nnpm install\nnpm install --prefix app\nnpm install --prefix server\nnpm install --prefix ../../all.this/modules/monad/Typescript",
    "cd ~/Neuroverse/apps/FullTrailer\nnpm install\nnpm install --prefix app\nnpm install --prefix server\nnpm install --prefix ../../all.this/modules/monad/Typescript");
  t("paso4.title",
    "Configurar el monad",
    "Configure the monad",
    "monad を設定する");
  t("paso4.text",
    "Copia el ejemplo, genera una semilla nueva (no reutilices la de otro monad) y anota el nombre de tu equipo.",
    "Copy the example, generate a new seed (do not reuse another monad's) and note your machine's name.",
    "サンプルをコピーし、新しいシード（他の monad のものは再利用しないでください）を生成して、お使いのマシンの名前を控えます。");
  t("paso4.code",
    "cd ~/Neuroverse/apps/FullTrailer\ncp monad/.env.example monad/.env\nopenssl rand -hex 32\nhostname",
    "cd ~/Neuroverse/apps/FullTrailer\ncp monad/.env.example monad/.env\nopenssl rand -hex 32\nhostname",
    "cd ~/Neuroverse/apps/FullTrailer\ncp monad/.env.example monad/.env\nopenssl rand -hex 32\nhostname");
  t("paso4.text2",
    "Edita monad/.env. Las rutas son absolutas porque el monad corre desde su propio checkout.",
    "Edit monad/.env. Paths are absolute because the monad runs from its own checkout.",
    "monad/.env を編集します。monad は自身のチェックアウトから実行されるため、パスは絶対パスです。");
  t("paso4.env",
    "SEED=<la salida de openssl rand -hex 32>\nME_NAMESPACE=fulltrailer.<hostname>\nMONAD_NAME=fulltrailer\nPORT=4100\nMONAD_SELF_TAGS=local.netget,<hostname>,127.0.0.1\nME_STATE_DIR=/ruta/absoluta/a/apps/FullTrailer/monad/me-state\nMONAD_SELF_CONFIG_PATH=/ruta/absoluta/a/apps/FullTrailer/monad/self.json",
    "SEED=<output of openssl rand -hex 32>\nME_NAMESPACE=fulltrailer.<hostname>\nMONAD_NAME=fulltrailer\nPORT=4100\nMONAD_SELF_TAGS=local.netget,<hostname>,127.0.0.1\nME_STATE_DIR=/absolute/path/to/apps/FullTrailer/monad/me-state\nMONAD_SELF_CONFIG_PATH=/absolute/path/to/apps/FullTrailer/monad/self.json",
    "SEED=<openssl rand -hex 32 の出力>\nME_NAMESPACE=fulltrailer.<hostname>\nMONAD_NAME=fulltrailer\nPORT=4100\nMONAD_SELF_TAGS=local.netget,<hostname>,127.0.0.1\nME_STATE_DIR=/absolute/path/to/apps/FullTrailer/monad/me-state\nMONAD_SELF_CONFIG_PATH=/absolute/path/to/apps/FullTrailer/monad/self.json");
  t("paso4.text3",
    "Si MONAD_SELF_CONFIG_PATH apunta a un archivo que no existe, el monad crea ahí su self.json.",
    "If MONAD_SELF_CONFIG_PATH points to a file that does not exist, the monad creates its self.json there.",
    "MONAD_SELF_CONFIG_PATH が存在しないファイルを指している場合、monad はそこに self.json を作成します。");
  t("paso5.title",
    "Apuntar la app al monad",
    "Point the app at the monad",
    "アプリを monad に向ける");
  t("paso5.text",
    "Sin esto, la app le habla al servidor desde el que se cargó, y el servidor de Vite no reenvía el tráfico de .me. Crea app/.env.local con el mismo nombre que pusiste en ME_NAMESPACE.",
    "Without this, the app talks to the server it was loaded from, and the Vite server does not forward .me traffic. Create app/.env.local with the same name you set in ME_NAMESPACE.",
    "これがないと、アプリは読み込まれたサーバーに接続しますが、Vite サーバーは .me のトラフィックを転送しません。ME_NAMESPACE に設定したものと同じ名前で app/.env.local を作成します。");
  t("paso5.code",
    "VITE_MONAD_ORIGIN=http://localhost:4100\nVITE_MONAD_ROOT_NAMESPACE=fulltrailer.<hostname>",
    "VITE_MONAD_ORIGIN=http://localhost:4100\nVITE_MONAD_ROOT_NAMESPACE=fulltrailer.<hostname>",
    "VITE_MONAD_ORIGIN=http://localhost:4100\nVITE_MONAD_ROOT_NAMESPACE=fulltrailer.<hostname>");
  t("paso6.title",
    "Opcional: combustible desde Samsara",
    "Optional: fuel from Samsara",
    "任意：Samsara から燃料情報を取得する");
  t("paso6.text",
    "Tractos muestra el combustible por GPS si el servidor de apoyo tiene un token de Samsara. Sin token, esos tractos dicen Sin GPS y todo lo demás funciona. Guárdalo en server/.env.",
    "Tractos shows GPS fuel if the support server has a Samsara token. Without a token, those tractors say Sin GPS (No GPS) and everything else works. Save it in server/.env.",
    "サポートサーバーに Samsara のトークンがあると、Tractos は GPS の燃料情報を表示します。トークンがない場合、該当するトラクターには Sin GPS（GPSなし）と表示され、それ以外はすべて動作します。トークンは server/.env に保存します。");
  t("paso6.code",
    "SAMSARA_API_TOKEN=<tu token de Samsara>",
    "SAMSARA_API_TOKEN=<your Samsara token>",
    "SAMSARA_API_TOKEN=<Samsara のトークン>");
  t("paso7.title",
    "Arrancar",
    "Start",
    "起動する");
  t("paso7.text",
    "Un solo comando levanta la app (Vite), el servidor de apoyo (puerto 4000) y el monad (puerto 4100).",
    "A single command starts the app (Vite), the support server (port 4000) and the monad (port 4100).",
    "1つのコマンドで、アプリ（Vite）、サポートサーバー（ポート4000）、monad（ポート4100）が起動します。");
  t("paso7.code",
    "cd ~/Neuroverse/apps/FullTrailer\nnpm run dev",
    "cd ~/Neuroverse/apps/FullTrailer\nnpm run dev",
    "cd ~/Neuroverse/apps/FullTrailer\nnpm run dev");
  t("paso7.text2",
    "Abre la dirección que imprima Vite, normalmente http://localhost:5173.",
    "Open the address Vite prints, usually http://localhost:5173.",
    "Vite が表示するアドレスを開きます。通常は http://localhost:5173 です。");
  t("uso.title",
    "Usar cada vista",
    "Using each view",
    "各ビューの使い方");
  t("uso.entrada.title",
    "Entrar",
    "Signing in",
    "ログイン");
  t("uso.entrada.text",
    "La app abre en una pantalla de entrada. Se entra con una identidad .me, de cuatro maneras: una identidad guardada en este navegador, la frase de recuperación de 12 palabras, usuario y contraseña, o continuar con la identidad que ya tiene el navegador.",
    "The app opens on a sign-in screen. You sign in with a .me identity, in four ways: an identity saved in this browser, the 12-word recovery phrase, username and password, or continuing with the identity the browser already has.",
    "アプリはログイン画面から始まります。.me のアイデンティティでログインする方法は4つあります：このブラウザーに保存されたアイデンティティ、12語のリカバリーフレーズ、ユーザー名とパスワード、またはブラウザーがすでに持っているアイデンティティで続行する方法です。");
  t("uso.entrada.text2",
    "La primera vez, con la frase se pide un usuario y una contraseña para guardar la identidad en este navegador, y luego Vincular la registra en FullTrailer. Registrar es siempre una acción aparte: abrir la página no crea ni escribe nada. Entrar no da permisos por sí solo; lo que puedes hacer lo decide el monad.",
    "The first time, with the phrase it asks for a username and a password to save the identity in this browser, and then Vincular (Link) registers it in FullTrailer. Registering is always a separate action: opening the page does not create or write anything. Signing in does not grant permissions by itself; what you can do is decided by the monad.",
    "初回は、フレーズを使うとユーザー名とパスワードを求められ、このブラウザーにアイデンティティが保存されます。その後 Vincular（リンク）で FullTrailer に登録します。登録は常に別の操作です。ページを開いただけでは何も作成も書き込みもされません。ログインだけでは権限は与えられず、何ができるかは monad が決めます。");
  t("uso.entrada.text3",
    "Al registrar una identidad por primera vez, la app inicializa el catálogo. Si se corta, Reintentar inicialización continúa donde se quedó y no duplica nada.",
    "When an identity is registered for the first time, the app initializes the catalog. If it is interrupted, Reintentar inicialización (Retry initialization) continues where it left off and duplicates nothing.",
    "アイデンティティを初めて登録すると、アプリがカタログを初期化します。中断された場合は、Reintentar inicialización（初期化を再試行）が中断した箇所から再開し、重複は作りません。");
  t("uso.inicio.title",
    "Inicio",
    "Inicio (Home)",
    "Inicio（ホーム）");
  t("uso.inicio.text",
    "Muestra el título de la app, leído de .me, y cuántas unidades hay configuradas. Iniciar abre Unidades.",
    "Shows the app's title, read from .me, and how many units are configured. Iniciar (Start) opens Unidades.",
    "アプリのタイトル（.me から読み込み）と、設定済みのユニット数を表示します。Iniciar（開始）で Unidades が開きます。");
  t("uso.unidades.title",
    "Unidades",
    "Unidades (Units)",
    "Unidades（ユニット）");
  t("uso.unidades.text",
    "Lista las unidades con su estatus. + Nueva unidad abre el formulario: número económico, tipo (sencillo: tracto y un remolque; full: tracto, dolly y dos remolques), tractocamión, remolques, dolly, operador, programa, kilometraje, número de serie del GPS y estatus. Hacen falta el número económico y el tractocamión. Cada unidad tiene su botón para quitarla.",
    "Lists the units with their status. + Nueva unidad (New unit) opens the form: unit number (número económico), type (sencillo: tractor and one trailer; full: tractor, dolly and two trailers), tractor, trailers, dolly, driver, program, mileage, GPS serial number and status. The unit number and the tractor are required. Each unit has a button to remove it.",
    "ユニットを状態とともに一覧表示します。+ Nueva unidad（新規ユニット）でフォームが開きます：ユニット番号（número económico）、タイプ（sencillo：トラクター1台とトレーラー1台、full：トラクター、ドーリー、トレーラー2台）、トラクター、トレーラー、ドーリー、運転手、プログラム、走行距離、GPSのシリアル番号、状態。ユニット番号とトラクターは必須です。各ユニットには削除ボタンがあります。");
  t("uso.unidades.text2",
    "Los estatus son: disponible, activo, mantenimiento preventivo, mantenimiento correctivo, accidentado, taller externo y rezago. Hoy las opciones de los selectores salen de un catálogo de ejemplo que va en el código (fleetCatalog.ts), no de Tractos, Remolques ni Operadores.",
    "The statuses are: available, active, preventive maintenance, corrective maintenance, accident, external shop and rezago (backlog). Today the selector options come from a sample catalog that is in the code (fleetCatalog.ts), not from Tractos, Remolques or Operadores.",
    "状態は次のとおりです：利用可能、稼働中、予防整備、是正整備、事故、外部整備工場、rezago（滞留）。現在、セレクターの選択肢は、Tractos、Remolques、Operadores からではなく、コード内のサンプルカタログ（fleetCatalog.ts）から取得されます。");
  t("uso.tractos.title",
    "Tractos",
    "Tractos (Tractors)",
    "Tractos（トラクター）");
  t("uso.tractos.text",
    "Una tarjeta por tracto, con su clave, si está activo, su configuración (solo, con remolque o doble) y el combustible en porcentaje. Se busca por clave, marca o placas. Nuevo tracto y el lápiz de cada tarjeta abren el formulario: clave, descripción, marca, modelo, placas, número de serie, base de operación, estatus (activo o inactivo) y las unidades que arrastra (remolque 1, dolly, remolque 2).",
    "One card per tractor, with its code, whether it is active, its configuration (alone, with trailer or double) and fuel as a percentage. You can search by code, make or plates. Nuevo tracto (New tractor) and the pencil on each card open the form: code, description, make, model, plates, serial number, operating base, status (active or inactive) and the units it pulls (trailer 1, dolly, trailer 2).",
    "トラクターごとに1枚のカードを表示します。コード、稼働中かどうか、構成（単独、トレーラー付き、またはダブル）、燃料の割合（%）が載っています。コード、メーカー、ナンバープレートで検索できます。Nuevo tracto（新規トラクター）と各カードの鉛筆アイコンでフォームが開きます：コード、説明、メーカー、モデル、ナンバープレート、シリアル番号、運用拠点、状態（稼働または停止）、牽引するユニット（トレーラー1、ドーリー、トレーラー2）。");
  t("uso.tractos.text2",
    "Al guardar un tracto con remolque asignado se le da el siguiente folio de factura (F-0000001, F-0000002…), que aparece como Pendiente de timbrar y se captura en Facturas.",
    "When a tractor with an assigned trailer is saved, it gets the next invoice folio number (F-0000001, F-0000002…), which appears as Pendiente de timbrar (Pending stamping) and is entered in Facturas.",
    "トレーラーが割り当てられたトラクターを保存すると、次の請求書フォリオ番号（F-0000001、F-0000002…）が付与されます。これは Pendiente de timbrar（印紙付与待ち）と表示され、Facturas で入力します。");
  t("uso.remolques.title",
    "Remolques",
    "Remolques (Trailers)",
    "Remolques（トレーラー）");
  t("uso.remolques.text",
    "Una tarjeta por remolque. Se busca por clave, placas o serie. Nuevo remolque y el lápiz abren el formulario: clave, tipo de caja (caja seca 53 o 48, caja refrigerada, plataforma, tolva u otro), descripción, marca, modelo, placas, serie y base de operación. La clave no se edita una vez creado.",
    "One card per trailer. You can search by code, plates or serial number. Nuevo remolque (New trailer) and the pencil open the form: code, box type (dry van 53 or 48, refrigerated box, flatbed, hopper or other), description, make, model, plates, serial number and operating base. The code cannot be edited once created.",
    "トレーラーごとに1枚のカードを表示します。コード、ナンバープレート、シリアル番号で検索できます。Nuevo remolque（新規トレーラー）と鉛筆アイコンでフォームが開きます：コード、荷台タイプ（ドライバン 53 または 48、冷蔵、フラットベッド、ホッパー、その他）、説明、メーカー、モデル、ナンバープレート、シリアル番号、運用拠点。コードは作成後に編集できません。");
  t("uso.dollies.title",
    "Dollies",
    "Dollies",
    "Dollies（ドーリー）");
  t("uso.dollies.text",
    "Igual que Remolques, para dollies: clave, descripción, marca, modelo, placas, serie y base. Se busca por clave, placas o serie.",
    "Same as Remolques, for dollies: code, description, make, model, plates, serial number and base. You can search by code, plates or serial number.",
    "Remolques と同様に、ドーリー用です：コード、説明、メーカー、モデル、ナンバープレート、シリアル番号、拠点。コード、ナンバープレート、シリアル番号で検索できます。");
  t("uso.operadores.title",
    "Operadores",
    "Operadores (Drivers)",
    "Operadores（運転手）");
  t("uso.operadores.text",
    "Una tarjeta por operador. Se busca por nombre, licencia o base. El formulario pide nombre completo, licencia, tipo de licencia (federal tipo E, federal tipo B o estatal), teléfono, categoría (local, foráneo o internacional), base, fecha de ingreso y estado.",
    "One card per driver. You can search by name, license or base. The form asks for full name, license, license type (federal type E, federal type B or state), phone, category (local, long-haul or international), base, start date and status.",
    "運転手ごとに1枚のカードを表示します。名前、免許、拠点で検索できます。フォームでは次の項目を入力します：氏名、免許、免許の種類（連邦タイプE、連邦タイプB、または州）、電話番号、区分（ローカル、都市間、国際）、拠点、入社日、ステータス。");
  t("uso.operadores.text2",
    "La foto se sube al servidor de apoyo (solo imágenes, hasta 5 MB) y el operador guarda la dirección de la imagen. Los archivos quedan en server/uploads.",
    "The photo is uploaded to the support server (images only, up to 5 MB) and the driver record stores the image address. The files are kept in server/uploads.",
    "写真はサポートサーバーにアップロードされ（画像のみ、最大5 MB）、運転手のレコードには画像のアドレスが保存されます。ファイルは server/uploads に保存されます。");
  t("uso.facturas.title",
    "Facturas",
    "Facturas (Invoices)",
    "Facturas（請求書）");
  t("uso.facturas.text",
    "Lista las unidades facturables: los tractos que ya tienen folio. Se busca por folio, tracto o remolque. Captura de cada folio: fecha, kilómetros recorridos, concepto y tarifa por kilómetro en pesos. La app calcula subtotal, IVA al 16 % y total.",
    "Lists the billable units: the tractors that already have a folio number. You can search by folio, tractor or trailer. Entry for each folio: date, kilometers traveled, concept and rate per kilometer in pesos. The app calculates subtotal, 16 % VAT (IVA) and total.",
    "請求対象のユニット、つまりすでにフォリオ番号があるトラクターを一覧表示します。フォリオ、トラクター、トレーラーで検索できます。各フォリオの入力項目：日付、走行距離（km）、品目、1kmあたりの料金（ペソ）。アプリが小計、IVA（付加価値税）16 %、合計を計算します。");
  t("uso.facturas.text2",
    "Marcar como timbrada solo cambia el estatus en la app. No timbra ante el SAT.",
    "Marcar como timbrada (Mark as stamped) only changes the status in the app. It does not stamp with the SAT.",
    "Marcar como timbrada（timbrado 済みにする）は、アプリ内のステータスを変えるだけです。SAT への timbrado は行いません。");
  t("uso.maps.title",
    "Maps",
    "Maps",
    "Maps");
  t("uso.maps.text",
    "Muestra las zonas de respuesta sobre el mapa de México y, debajo, su lista. Al elegir una zona, en el mapa o en la lista, se abre una tarjeta con las rutas .me que la describen (su lugar, latitud y longitud) y un enlace a OpenStreetMap. Las flechas pasan a la zona anterior o siguiente.",
    "Shows the response zones on the map of Mexico and, below it, their list. When you pick a zone, on the map or in the list, a card opens with the .me paths that describe it (its place, latitude and longitude) and a link to OpenStreetMap. The arrows move to the previous or next zone.",
    "メキシコの地図上に対応ゾーンを表示し、その下にゾーンの一覧を表示します。地図または一覧でゾーンを選ぶと、そのゾーンを説明する .me パス（場所、緯度、経度）と OpenStreetMap へのリンクを含むカードが開きます。矢印で前後のゾーンに移動します。");
  t("uso.maps.text2",
    "En un namespace nuevo no hay zonas: la vista ofrece Cargar zonas de respuesta, que escribe los lugares y las zonas iniciales.",
    "A new namespace has no zones: the view offers Cargar zonas de respuesta (Load response zones), which writes the initial places and zones.",
    "新しいネームスペースにはゾーンがありません。ビューに Cargar zonas de respuesta（対応ゾーンを読み込む）が表示され、初期の場所とゾーンが書き込まれます。");
  t("limites.title",
    "Límites de hoy",
    "Limits today",
    "現時点の制限");
  t("limites.lista.0",
    "El repositorio de la app es privado: hoy no se puede clonar sin acceso.",
    "The app's repository is private: today it cannot be cloned without access.",
    "アプリのリポジトリは非公開のため、現時点ではアクセス権がないとクローンできません。");
  t("limites.lista.1",
    "La dependencia de this.gui apunta a una carpeta local, por eso la app no se instala ni compila sin el checkout de all.this.",
    "The this.gui dependency points to a local folder, so the app cannot be installed or built without the all.this checkout.",
    "this.gui への依存はローカルフォルダを指しているため、all.this のチェックアウトがないとアプリはインストールもビルドもできません。");
  t("limites.lista.2",
    "El monad se arranca desde un checkout de all.this, no desde un paquete.",
    "The monad is started from an all.this checkout, not from a package.",
    "monad は、パッケージではなく all.this のチェックアウトから起動します。");
  t("limites.lista.3",
    "Los datos de tu flota no vienen con la app: se capturan en las vistas.",
    "Your fleet's data does not come with the app: it is entered in the views.",
    "フリートのデータはアプリに含まれていません。各ビューで入力します。");
  t("cierre.line",
    "Ir transformando el camino del transporte en algoritmo.",
    "Turning the road of transport into algorithm.",
    "運ぶ道を\nアルゴリズムに\n変えてゆく");
  t("footer.line",
    "Logística inteligente",
    "Smart logistics",
    "スマート物流");
  t("footer.text",
    "FullTrailer · Veracruz, México · Hecho sobre .me (neurons.me)",
    "FullTrailer · Veracruz, México · Built on .me (neurons.me)",
    "FullTrailer · Veracruz, México · .me（neurons.me）上に構築");
  t("meta.description",
    "FullTrailer · Logística y mantenimiento de flota · Veracruz, México",
    "FullTrailer · Fleet logistics and maintenance · Veracruz, México",
    "FullTrailer · フリートの物流とメンテナンス · Veracruz, México");
  t("nav.idioma",
    "Idioma",
    "Language",
    "言語");

  me.apps.fulltrailer.idiomas.es("Español");
  me.apps.fulltrailer.idiomas.en("English");
  me.apps.fulltrailer.idiomas.ja("日本語");

  window.FullTrailerMe = me;
})();
