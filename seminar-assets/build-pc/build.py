"""Build with Pedagog BilimAI College's learning-games skill and its optional camera module.

python build.py --skill <plugin-folder>/skills/learning-games [--content ../chef]
The compiled file has no network dependencies until the player enables gestures.
"""
import argparse
import pathlib
import subprocess
import sys
import tempfile

parser = argparse.ArgumentParser()
parser.add_argument("--skill", required=True, type=pathlib.Path)
parser.add_argument("--content", type=pathlib.Path, default=pathlib.Path(__file__).parent)
args = parser.parse_args()
skill = args.skill.resolve()
here = args.content.resolve()
camera = (skill.parents[1] / "assets/mediapipe/camera-tracking.js").read_text(encoding="utf-8-sig")
with tempfile.TemporaryDirectory() as tmp:
    output = pathlib.Path(tmp) / "game.html"
    subprocess.run([sys.executable, "-B", "scripts/build_game.py", "--content", str(here),
                    "--output", str(output)], cwd=skill, check=True)
    html = output.read_text(encoding="utf-8")

# Keep the skill's offline policy except for the pinned hand tracker, its WASM and model.
sdk = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21"
models = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/"
if sdk not in camera or "</script" in camera.lower() or html.count("script-src 'unsafe-inline';") != 1:
    raise ValueError("Check MediaPipe version and CSP before rebuilding")
html = html.replace("script-src 'unsafe-inline';",
    f"script-src 'unsafe-inline' 'wasm-unsafe-eval' {sdk}/; connect-src {sdk}/ {models};")
language = """
if (['kk','kz'].includes(new URLSearchParams(location.search).get('lang'))) {
  document.documentElement.lang = 'kk';
  const data = document.getElementById('game-data');
  const game = JSON.parse(data.textContent);
  game.lang = 'kk';
  document.title = game.title = game.titleKK || 'Компьютер құрастыр';
  data.textContent = JSON.stringify(game);
}
"""
anchor = "</script>\n<script>"
if html.count(anchor) != 1:
    raise ValueError("Check the learning-games template")
html = html.replace(anchor, "</script>\n<script>" + camera + language + anchor)
(here.parent / f"{here.name}.html").write_text(html, encoding="utf-8", newline="\n")
