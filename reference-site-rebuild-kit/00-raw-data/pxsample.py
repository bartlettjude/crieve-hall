#!/usr/bin/env python3
"""Pure-stdlib PNG pixel sampler. usage: pxsample.py file.png x,y[:label] ..."""
import sys, zlib, struct

def read_png(path):
    data = open(path, 'rb').read()
    assert data[:8] == b'\x89PNG\r\n\x1a\n', 'not a png'
    pos, idat, w = 8, b'', None
    while pos < len(data):
        ln = struct.unpack('>I', data[pos:pos+4])[0]
        typ = data[pos+4:pos+8]
        body = data[pos+8:pos+8+ln]
        if typ == b'IHDR':
            w, h, depth, ctype = struct.unpack('>IIBB', body[:10])
            assert depth == 8 and ctype in (2, 6), f'unsupported depth={depth} ctype={ctype}'
            nch = 3 if ctype == 2 else 4
        elif typ == b'IDAT':
            idat += body
        elif typ == b'IEND':
            break
        pos += 12 + ln
    raw = zlib.decompress(idat)
    stride = w * nch
    out = bytearray(h * stride)
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]; p += 1
        line = bytearray(raw[p:p+stride]); p += stride
        if f == 1:
            for i in range(nch, stride): line[i] = (line[i] + line[i-nch]) & 255
        elif f == 2:
            for i in range(stride): line[i] = (line[i] + prev[i]) & 255
        elif f == 3:
            for i in range(stride):
                a = line[i-nch] if i >= nch else 0
                line[i] = (line[i] + ((a + prev[i]) >> 1)) & 255
        elif f == 4:
            for i in range(stride):
                a = line[i-nch] if i >= nch else 0
                b = prev[i]
                c = prev[i-nch] if i >= nch else 0
                pa, pb, pc = abs(b-c), abs(a-c), abs(a+b-2*c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 255
        out[y*stride:(y+1)*stride] = line
        prev = line
    return w, h, nch, bytes(out)

w, h, nch, px = read_png(sys.argv[1])
print(f'# {sys.argv[1]}  {w}x{h}  channels={nch}')
for spec in sys.argv[2:]:
    coord, _, label = spec.partition(':')
    x, y = (int(v) for v in coord.split(','))
    if not (0 <= x < w and 0 <= y < h):
        print(f'  ({x},{y}) OUT OF BOUNDS'); continue
    i = (y*w + x) * nch
    r, g, b = px[i], px[i+1], px[i+2]
    print(f'  ({x:>5},{y:>5})  #{r:02X}{g:02X}{b:02X}  rgb({r},{g},{b})  {label}')
