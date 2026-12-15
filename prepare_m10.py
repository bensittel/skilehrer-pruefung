"""Optional: stage only the already tested Ski 50 archive and Vosk runtime for same-origin hosting."""
from pathlib import Path
import hashlib, json, re, urllib.request
ROOT='https://bensittel.github.io/ski-sprachtest/'
DEST=Path(__file__).resolve().parent/'m10-dist'
ID='vosk-model-small-de-0.15-dslv-50'
DEST.mkdir(exist_ok=True)
def get(path):
    with urllib.request.urlopen(ROOT+path,timeout=120) as r: return r.read()
catalog=get('models/phase2/setup-v10.json'); data=json.loads(catalog)
m=next(x for x in data['models'] if x['id']==ID)
assert data['schema']==1 and m['index']==4 and m['weight']==.5
assert re.fullmatch('[a-f0-9]{64}',m['sha256']) and m['archive']==ID+'-'+m['sha256'][:12]+'.tar.gz'
assert 1_000_000 < m['bytes'] < 100*1024*1024
print('Lade ausschließlich Ski 50:',m['bytes'],'Bytes')
archive=get('models/phase2/'+m['archive']); assert len(archive)==m['bytes'] and archive[:2]==b'\x1f\x8b'
assert hashlib.sha256(archive).hexdigest()==m['sha256'], 'SHA-256 stimmt nicht überein'
lib=get('vendor/vosk.js'); assert len(lib)>10000 and b'KaldiRecognizer' in lib
(DEST/m['archive']).write_bytes(archive); (DEST/'vosk.js').write_bytes(lib); (DEST/'setup-v10.json').write_bytes(catalog)
print('SHA-256 geprüft. Ordner m10-dist/ zusammen mit der PWA veröffentlichen.')
