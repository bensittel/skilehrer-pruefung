#!/usr/bin/env python3
"""Private same-origin Notenblatt test server. No audio files or transcripts logged."""
import argparse, io, json, ssl, threading, wave
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parent
MAX=12*1024*1024

def make_handler(model, slots):
    class Handler(SimpleHTTPRequestHandler):
        def __init__(self,*a,**kw): super().__init__(*a,directory=str(ROOT),**kw)
        def log_message(self,*a): pass
        def reply(self,status,data):
            b=json.dumps(data,ensure_ascii=False).encode(); self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
        def do_GET(self):
            if self.path=='/api/speech57/health': return self.reply(200,{'ready':True,'engine':'faster-whisper'})
            # Never serve server scripts, tests, directory listings or arbitrary files.
            allowed={'/','/index.html','/sw.js','/manifest.webmanifest','/audio57.js','/audio57-worklet.js','/dslv-header.png','/icon-192.png','/icon-512.png','/apple-touch-icon.png'}
            if urlsplit(self.path).path not in allowed: return self.send_error(404)
            if self.path=='/': self.path='/index.html'
            return super().do_GET()
        def do_HEAD(self): return self.send_error(405)
        def do_POST(self):
            if self.path!='/api/speech57/transcribe': return self.reply(404,{'error':'not found'})
            origin=self.headers.get('Origin');host=self.headers.get('Host');
            if origin and urlsplit(origin).netloc!=host: return self.reply(403,{'error':'origin'})
            if self.headers.get('Sec-Fetch-Site')=='cross-site':return self.reply(403,{'error':'origin'})
            if self.headers.get_content_type()!='audio/wav':return self.reply(415,{'error':'audio/wav required'})
            try:n=int(self.headers.get('Content-Length','0'))
            except ValueError:return self.reply(400,{'error':'length'})
            if n<44 or n>MAX:return self.reply(413,{'error':'size'})
            raw=self.rfile.read(n)
            try:
                with wave.open(io.BytesIO(raw)) as w:
                    if w.getnchannels()!=1 or w.getsampwidth()!=2 or not 8000<=w.getframerate()<=96000 or w.getnframes()/w.getframerate()>46:raise ValueError('format')
            except Exception:return self.reply(400,{'error':'invalid wav'})
            if not slots.acquire(timeout=60):return self.reply(503,{'error':'busy'})
            try:
                segments,_=model.transcribe(io.BytesIO(raw),language='de',beam_size=1,vad_filter=True,condition_on_previous_text=False,initial_prompt='Skilehrerprüfung, Kantbewegungen, Kurvenwechsel, Kurvensteuerung, Unterrichtsverlauf, Organisation, Vermittlung, Demonstration.')
                text=' '.join(s.text.strip() for s in segments).strip()
                return self.reply(200,{'text':text})
            except Exception:return self.reply(500,{'error':'transcription failed'})
            finally:slots.release()
    return Handler

def main():
    p=argparse.ArgumentParser();p.add_argument('--host',default='127.0.0.1');p.add_argument('--port',type=int,default=8765);p.add_argument('--model',default='base');p.add_argument('--device',default='cpu');p.add_argument('--compute-type',default='int8');p.add_argument('--workers',type=int,default=3);p.add_argument('--cert');p.add_argument('--key');a=p.parse_args()
    if bool(a.cert)!=bool(a.key):p.error('cert and key must be provided together')
    if a.host not in ('127.0.0.1','localhost','::1') and not a.cert:p.error('For phone access use trusted HTTPS (--cert/--key), or a private HTTPS reverse proxy to localhost.')
    from faster_whisper import WhisperModel
    print('Modell wird geladen (erster Start benötigt Download) …',flush=True)
    model=WhisperModel(a.model,device=a.device,compute_type=a.compute_type,num_workers=a.workers)
    server=ThreadingHTTPServer((a.host,a.port),make_handler(model,threading.BoundedSemaphore(a.workers)))
    if a.cert:
        ctx=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);ctx.load_cert_chain(a.cert,a.key);server.socket=ctx.wrap_socket(server.socket,server_side=True)
    print(f'Notenblatt bereit: {"https" if a.cert else "http"}://{a.host}:{a.port}',flush=True);server.serve_forever()
if __name__=='__main__':main()
