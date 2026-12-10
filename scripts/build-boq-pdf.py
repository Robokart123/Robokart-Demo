"""Builds a client-facing BOQ PDF (no prices) from labs.json for every lab that has boqPdf set."""
import json, sys, os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, Image
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

pdfmetrics.registerFont(TTFont('DV', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DVB', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
web = sys.argv[1]
data = json.load(open(os.path.join(web, 'src/content/labs.json'), encoding='utf-8'))
INK, BRAND, MINT = colors.HexColor('#0A1230'), colors.HexColor('#4285F4'), colors.HexColor('#52BF98')
s_body = ParagraphStyle('b', fontName='DV', fontSize=7.6, leading=9.6, textColor=INK)
s_item = ParagraphStyle('i', parent=s_body, fontName='DVB')
s_head = ParagraphStyle('h', parent=s_body, fontName='DVB', textColor=colors.white, fontSize=8)
s_grp = ParagraphStyle('g', parent=s_body, fontName='DVB', textColor=BRAND, fontSize=8.4)
s_title = ParagraphStyle('t', fontName='DVB', fontSize=17, leading=21, textColor=INK)
s_sub = ParagraphStyle('s', fontName='DV', fontSize=8.5, leading=11.5, textColor=colors.HexColor('#5b6785'))

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

for lab in data['labs']:
    if not lab.get('boqPdf'):
        continue
    out = os.path.join(web, 'public', lab['boqPdf'])
    doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=14 * mm, rightMargin=14 * mm, topMargin=14 * mm, bottomMargin=16 * mm,
                            title=f"{lab['name']} – Bill of Quantities", author='Robokart')
    els = []
    logo = os.path.join(web, 'public/brand/robokart-logo.png')
    if os.path.exists(logo):
        img = Image(logo); r = img.imageWidth / img.imageHeight; img.drawHeight = 11 * mm; img.drawWidth = 11 * mm * r; img.hAlign = 'LEFT'
        els += [img, Spacer(1, 5 * mm)]
    els += [Paragraph(f"{esc(lab['name'])} — Bill of Quantities", s_title), Spacer(1, 2 * mm),
            Paragraph(esc(lab.get('boqNote', '')) + ' This document does not contain pricing. For a quotation, contact abhishek@robokart.com · +91 91525 58593.', s_sub),
            Spacer(1, 5 * mm)]
    rows = [[Paragraph(h, s_head) for h in ['#', 'Item', 'Specification', 'Qty', 'Unit']]]
    style = [('BACKGROUND', (0, 0), (-1, 0), INK), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
             ('LINEBELOW', (0, 1), (-1, -1), 0.3, colors.HexColor('#d9deea')),
             ('TOPPADDING', (0, 0), (-1, -1), 3.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5)]
    group = None
    order = lab.get('boqGroups') or []
    for r in sorted(lab['boq'], key=lambda r: (order.index(r['group']) if r['group'] in order else 99, r['sr'])):
        if r['group'] != group:
            group = r['group']
            rows.append([Paragraph(esc(group), s_grp), '', '', '', ''])
            style += [('SPAN', (0, len(rows) - 1), (-1, len(rows) - 1)), ('BACKGROUND', (0, len(rows) - 1), (-1, len(rows) - 1), colors.HexColor('#eef3fe'))]
        rows.append([Paragraph(str(r['sr']), s_body), Paragraph(esc(r['item']), s_item), Paragraph(esc(r['specification']), s_body),
                     Paragraph(str(r['quantity']), s_body), Paragraph(esc(r['unit'] or '[UNIT NEEDED]'), s_body)])
    t = Table(rows, colWidths=[8 * mm, 42 * mm, 102 * mm, 10 * mm, 20 * mm], repeatRows=1)
    t.setStyle(TableStyle(style))
    els.append(t)

    def footer(c, d):
        c.saveState(); c.setFont('DV', 7); c.setFillColor(colors.HexColor('#5b6785'))
        c.drawString(14 * mm, 9 * mm, f"Robokart · {lab['name']} BOQ · robokart.com")
        c.drawRightString(A4[0] - 14 * mm, 9 * mm, f'Page {d.page}')
        c.setStrokeColor(MINT); c.setLineWidth(1.2); c.line(14 * mm, 12 * mm, A4[0] - 14 * mm, 12 * mm); c.restoreState()
    doc.build(els, onFirstPage=footer, onLaterPages=footer)
    print('wrote', out)
