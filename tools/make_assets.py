#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 554 (gaveteiro) com PIL."""
import os
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif%s.ttf"
VERDE = (61, 74, 58)
VERMELHO = (179, 64, 46)
CREME = (247, 241, 227)
CORES_FRASCO = [(127, 168, 138), (183, 201, 168), (217, 197, 138),
                (168, 184, 201), (201, 168, 168), (138, 176, 160)]


def fonte(tam, negrito=False):
    return ImageFont.truetype(SERIF % ("-Bold" if negrito else ""), tam)


GAVETAS = [
    ("Dipirona 500 mg", "84 un · lote D-231", None),
    ("Paracetamol 750 mg", "22 un · lote P-118", "repor 58"),
    ("Omeprazol 20 mg", "56 un · lote O-077", "vence em 5d"),
    ("Losartana 50 mg", "12 un · lote L-540", "repor 48"),
    ("Vitamina D 1000 UI", "45 un · lote V-309", "VENCIDO"),
    ("Soro fisiológico", "18 un · lote S-612", "repor 30"),
    ("Álcool 70% 1 L", "64 un · lote A-045", None),
    ("Termômetro digital", "9 un · lote T-900", None),
]


def desenhar(quadro=99):
    img = Image.new("RGB", (1200, 750), (233, 226, 207))
    d = ImageDraw.Draw(img)
    d.text((600, 44), "ARA 554 · FARMÁCIAS", font=fonte(32, True),
           fill=VERDE, anchor="mm")
    d.rounded_rectangle([50, 76, 1150, 700], 10, fill=(124, 90, 56),
                        outline=(84, 57, 31), width=8)
    # frascos na prateleira de cima
    for i in range(6):
        if i >= quadro:
            break
        cx = 300 + i * 120
        altura = 78 + (i % 3) * 16
        d.rounded_rectangle([cx - 24, 196 - altura, cx + 24, 196], 7,
                            fill=CORES_FRASCO[i], outline=(64, 81, 63), width=3)
        d.rectangle([cx - 9, 196 - altura - 14, cx + 9, 196 - altura],
                    fill=(138, 106, 69), outline=(84, 57, 31), width=2)
        d.rectangle([cx - 19, 196 - altura + 30, cx + 19, 196 - altura + 56],
                    fill=CREME, outline=(185, 168, 136))
    d.rectangle([70, 196, 1130, 208], fill=(84, 57, 31))
    # gavetas
    for i, (nome, rotulo, selo) in enumerate(GAVETAS):
        if i + 2 >= quadro:
            break
        x = 82 + (i % 4) * 262
        y = 232 + (i // 4) * 196
        cor_borda = VERMELHO if selo == "VENCIDO" else (84, 57, 31)
        d.rounded_rectangle([x, y, x + 240, y + 172], 6, fill=(138, 101, 63),
                            outline=cor_borda, width=4 if selo == "VENCIDO" else 3)
        d.rounded_rectangle([x + 22, y + 18, x + 218, y + 58], 3, fill=CREME,
                            outline=(176, 141, 79), width=2)
        d.text((x + 120, y + 38), nome, font=fonte(16, True), fill=VERDE,
               anchor="mm")
        d.text((x + 120, y + 84), rotulo, font=fonte(16),
               fill=(230, 220, 192), anchor="mm")
        if selo:
            cor = VERMELHO if selo == "VENCIDO" else (232, 161, 58)
            d.rounded_rectangle([x + 70, y + 102, x + 170, y + 130], 12, fill=cor)
            d.text((x + 120, y + 116), selo, font=fonte(15, True),
                   fill=(255, 255, 255), anchor="mm")
        d.arc([x + 88, y + 128, x + 152, y + 164], 0, 180,
              fill=(201, 162, 39), width=5)
    if quadro >= 10:
        d.text((82, 652), "receitas a separar: R-301 Ana · R-304 Roberto (7 itens)",
               font=fonte(20), fill=CREME)
        d.text((700, 652), "entregas: 3 alta prioridade", font=fonte(20, True),
               fill=(255, 217, 138))
    return img


def main():
    os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
    desenhar().save(os.path.join(RAIZ, "assets", "print.png"))
    quadros = [desenhar(q) for q in (3, 5, 7, 9, 10, 99)]
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"),
                    save_all=True, append_images=quadros[1:],
                    duration=[450] * 5 + [1600], loop=0)
    print("assets/print.png e assets/demo.gif gerados")


if __name__ == "__main__":
    main()
