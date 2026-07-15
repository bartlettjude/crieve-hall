#!/usr/bin/env python3
"""WCAG 2.1 contrast ratio. usage: contrast.py '#FFFFFF' '#90B09D' [...pairs]"""
import sys

def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def luminance(h):
    h = h.lstrip('#')
    r, g, b = (int(h[i:i+2], 16) for i in (0, 2, 4))
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def ratio(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

args = sys.argv[1:]
for fg, bg in zip(args[::2], args[1::2]):
    r = ratio(fg, bg)
    print(f"{fg} on {bg}: {r:.2f}:1  "
          f"AA-normal={'PASS' if r >= 4.5 else 'FAIL'}  "
          f"AA-large={'PASS' if r >= 3 else 'FAIL'}  "
          f"AAA-normal={'PASS' if r >= 7 else 'FAIL'}")
