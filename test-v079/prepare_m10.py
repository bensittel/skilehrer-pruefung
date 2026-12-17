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
assert m['sha256']=='323b6519f4e35fcb8ad4ecc4f68933441b37f7150c250ad84e8e5610801eac9c' and m['archive']==ID+'-'+m['sha256'][:12]+'.tar.gz'
assert 1_000_000 < m['bytes'] < 100*1024*1024
print('Lade ausschließlich Ski 50:',m['bytes'],'Bytes')
archive=get('models/phase2/'+m['archive']); assert len(archive)==m['bytes'] and archive[:2]==b'\x1f\x8b'
assert hashlib.sha256(archive).hexdigest()==m['sha256'], 'SHA-256 stimmt nicht überein'
lib=get('vendor/vosk.js'); assert hashlib.sha256(lib).hexdigest()=='29504515526e974f4cb053cf08811c4de5fb2a74007c0a5a957db50eaa8d5d0c', 'Vosk-Laufzeit: SHA-256 stimmt nicht überein'
(DEST/m['archive']).write_bytes(archive); (DEST/'vosk.js').write_bytes(lib); (DEST/'setup-v10.json').write_bytes(catalog)
print('SHA-256 geprüft. Ordner m10-dist/ zusammen mit der PWA veröffentlichen.')
