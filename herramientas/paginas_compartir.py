# Paginitas para compartir arreglos (deuda NF): a/<id del arreglo>-<instrumento>/index.html
# WhatsApp arma su cuadro leyendo el título fijo de la página (no ejecuta JavaScript): por eso cada canción e
# instrumento tiene la suya. Solo redirigen a la versión del estudiante (p/ · t/ · c/ · m/).
# La corre .github/workflows/paginas-compartir.yml cada cierto rato; a mano: python herramientas/paginas_compartir.py
import html, json, os, re, urllib.parse, urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITIO = 'https://patolastra.github.io/profe-apps/'
CUERDAS = ('guitarra', 'ukelele', 'bajo')
NOMBRES = {'piano': 'Piano', 'cajon': 'Cajón', 'metal': 'Metalófono', 'guitarra': 'Guitarra', 'ukelele': 'Ukelele', 'bajo': 'Bajo'}
CARPETA = {'piano': 'p', 'cajon': 'c', 'metal': 'm', 'guitarra': 't', 'ukelele': 't', 'bajo': 't'}


def leer(consulta):
    cfg = open(os.path.join(RAIZ, 'supabase', 'config.js'), encoding='utf-8').read()
    url = re.search(r'https://[a-z0-9]+\.supabase\.co', cfg).group(0)
    llave = re.search(r'sb_publishable[\w-]+', cfg).group(0)          # la pública, la misma del navegador
    r = urllib.request.Request(f'{url}/rest/v1/{consulta}', headers={'apikey': llave})
    with urllib.request.urlopen(r, timeout=30) as x:
        return json.loads(x.read())


def instrumentos(contenido):      # la misma regla del Mapa del Editor de arreglos (instUsados)
    try:
        d = json.loads(contenido or '{}') or {}
    except ValueError:
        return []
    cu = d.get('cuerdas') or {}
    usa = {'piano': d.get('secciones') or d.get('orden'), 'cajon': d.get('cajon'), 'metal': d.get('metal'), **{k: cu.get(k) for k in CUERDAS}}
    # {} cuenta como presente, igual que en el Editor
    return [k for k in NOMBRES if (usa[k] if k == 'piano' else usa[k] is not None and usa[k] is not False)]


def pagina(asset, inst, cancion):
    q = {'r': asset, **({'i': inst} if inst in CUERDAS else {}), 'n': cancion}
    destino = f'../../{CARPETA[inst]}/?' + urllib.parse.urlencode(q, quote_via=urllib.parse.quote)
    titulo = html.escape(f'{cancion} · {NOMBRES[inst]}')
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="Arreglo para ensayar con la canción">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="Arreglo para ensayar con la canción">
<meta property="og:type" content="website">
<meta property="og:url" content="{SITIO}a/{asset}-{inst}/">
<script>location.replace({json.dumps(destino).replace('<', chr(92) + 'u003c')});</script>
</head>
<body></body>
</html>
'''


def main():
    canciones = {c['id']: c['nombre'] for c in leer('repertorio_canciones?select=id,nombre')}
    hechas = 0
    for a in leer('repertorio_assets?tipo=eq.arreglo&select=id,cancion_id,estado,contenido'):
        nombre = canciones.get(a['cancion_id'])
        if not nombre or a.get('estado') == 'archivado' or not re.fullmatch(r'[a-z0-9]+', a['id']):
            continue
        for inst in instrumentos(a['contenido']):
            ruta = os.path.join(RAIZ, 'a', f"{a['id']}-{inst}", 'index.html')
            nueva = pagina(a['id'], inst, nombre).encode('utf-8')
            if os.path.exists(ruta) and open(ruta, 'rb').read().replace(b'\r\n', b'\n') == nueva:
                continue
            os.makedirs(os.path.dirname(ruta), exist_ok=True)
            open(ruta, 'wb').write(nueva)
            hechas += 1
            print('Lista:', f"a/{a['id']}-{inst}/", '·', nombre)
    print(hechas, 'nuevas o cambiadas')     # nunca se borran: puede haber links ya compartidos


main()
