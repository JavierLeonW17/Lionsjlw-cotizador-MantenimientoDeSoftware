# Pruebas de caracterización (Actividad 6 - reingeniería).
# Registran cómo se comporta el cotizador en casos fijos, para comprobar que la
# refactorización no cambia el resultado que ve el usuario.
#   python3 tests/caracterizacion.py --grabar   -> guarda la salida esperada
#   python3 tests/caracterizacion.py            -> compara con la salida esperada
# Requiere: pip install playwright  y un navegador Chrome/Chromium.
import json, sys, os, pathlib
from playwright.sync_api import sync_playwright
RAIZ = pathlib.Path(__file__).resolve().parents[1]
REPO = (RAIZ / "index.html").as_uri()
ESPERADA = RAIZ / "tests" / "salida-esperada.json"
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
CASOS = [
 ("", "camiseta", "5", []), ("Ana", "camiseta", "2.5", []), ("Ana", "camiseta", "", []),
 ("Ana", "camiseta", "0", []), ("Ana", "camiseta", "-3", []), ("Ana", "camiseta", "600", []),
 ("Ana", "camiseta", "500", []), ("Ana", "camiseta", "1", []), ("Ana", "camiseta", "11", ["Espalda"]),
 ("Ana", "camiseta", "12", ["Espalda"]), ("Ana", "camiseta", "49", ["Manga"]),
 ("Ana", "camiseta", "50", ["Espalda", "Manga"]), ("Laura Gómez", "buzo", "20", ["Espalda"]),
 ("Empresa XYZ", "buzo", "137", ["Espalda", "Manga"]), ("Pedro", "gorra", "13", []),
 ("Pedro", "mug", "12", []), ("Pedro", "termo", "50", []), ("Pedro", "bolso", "7", []),
 ("  Sofía  ", "bolso", "33", []),
]
out = {"casos": [], "zonas_por_producto": {}}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--disable-background-networking", "--disable-component-update", "--no-first-run"])
    pg = b.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(REPO); pg.evaluate("localStorage.clear()"); pg.reload()
    for prod in ["camiseta","buzo","gorra","mug","termo","bolso"]:
        pg.select_option("#producto", prod)
        out["zonas_por_producto"][prod] = pg.locator("#zonas label").all_inner_texts()
    for cli, prod, cant, zonas in CASOS:
        pg.reload()
        pg.fill("#cliente", cli); pg.select_option("#producto", prod); pg.fill("#cantidad", cant)
        for z in zonas: pg.locator("#zonas label", has_text=z).locator("input").check()
        pg.click("button[type=submit]")
        out["casos"].append({"entrada": [cli, prod, cant, zonas],
            "error": pg.inner_text("#mensajeError").strip(),
            "resultado": " | ".join(l.strip() for l in pg.inner_text("#resultado").splitlines() if l.strip())})
    pg.reload()
    out["historial"] = [l.split(" – ",1)[1] for l in pg.locator("#historial li").all_inner_texts()]
    out["errores_js"] = errs
    b.close()
if "--grabar" in sys.argv:
    ESPERADA.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf8")
    print(f"Salida esperada guardada: {len(out['casos'])} casos.")
    sys.exit(0)

esperada = json.loads(ESPERADA.read_text(encoding="utf8"))
fallas = 0
for i, (a, e) in enumerate(zip(out["casos"], esperada["casos"]), 1):
    ok = a == e
    fallas += not ok
    entrada = " ".join(str(x) for x in a["entrada"][1:3]) + (" +" + "+".join(a["entrada"][3]) if a["entrada"][3] else "")
    print(f"{'OK   ' if ok else 'FALLA'} caso {i:2d}: {entrada:<34} {a['error'] or a['resultado'].split(' | ')[-1]}")
for clave in ("zonas_por_producto", "historial", "errores_js"):
    ok = out[clave] == esperada[clave]
    fallas += not ok
    print(f"{'OK   ' if ok else 'FALLA'} {clave}")
print(f"\nResultado: {len(out['casos']) + 3 - fallas} de {len(out['casos']) + 3} comprobaciones iguales a la versión original.")
sys.exit(1 if fallas else 0)
