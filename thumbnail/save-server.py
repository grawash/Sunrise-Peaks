import http.server, os, sys, base64
ROOT = sys.argv[1]; OUT = sys.argv[2]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=ROOT,**k)
    def do_POST(s):
        n=int(s.headers['Content-Length']); d=s.rfile.read(n).decode()
        name=os.path.basename(s.path)
        data=base64.b64decode(d.split(',',1)[1])
        open(os.path.join(OUT,name),'wb').write(data)
        s.send_response(200); s.send_header('Access-Control-Allow-Origin','*'); s.end_headers(); s.wfile.write(b'ok')
http.server.ThreadingHTTPServer(('127.0.0.1',8765),H).serve_forever()
