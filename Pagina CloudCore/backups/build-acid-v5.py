from pathlib import Path
import re
from html import escape

original = Path('backups/index-editorial-v4.html').read_text(encoding='utf-8-sig')

def section(name):
    return re.search(r'<section\b[^>]*\bid="' + name + r'"[\s\S]*?</section>', original).group(0)

css = r'''
        :root {
            color-scheme: dark;
            --bg: #0A0A0A;
            --surface: #111111;
            --surface-raised: #161616;
            --ink: #F5F5F2;
            --muted: #A7A7A2;
            --line: #383834;
            --orange: #FF4D00;
            --acid: #D4FF00;
            --display: 'Anton', Impact, 'Arial Narrow', sans-serif;
            --mono: 'JetBrains Mono', 'Courier New', monospace;
            --body: 'Inter', Arial, sans-serif;
            --ease: cubic-bezier(0.16, 1, 0.3, 1);
            --gutter: clamp(20px, 4vw, 64px);
            --space: clamp(72px, 9vw, 140px);
            --max: 1440px;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--bg); color: var(--ink); font: 400 1rem/1.65 var(--body); }
        body.gallery-open { overflow: hidden; }
        ::selection { background: var(--acid); color: var(--bg); }
        h1,h2,h3,p,figure,dl,dd { margin: 0; }
        h1,h2,h3 { font-family: var(--display); font-weight: 400; text-transform: uppercase; line-height: .98; }
        h1 { font-size: clamp(4.25rem, 8.8vw, 9rem); line-height: .92; letter-spacing: -.025em; }
        h2 { font-size: clamp(2.8rem, 5.9vw, 6rem); letter-spacing: -.02em; }
        h3 { font-size: clamp(1.6rem, 2.5vw, 2.6rem); }
        em { font-style: normal; color: var(--acid); }
        p { color: var(--muted); max-width: 62ch; }
        a { color: inherit; text-underline-offset: 5px; }
        button,input,textarea { font: inherit; }
        button { cursor: pointer; }
        button,a { -webkit-tap-highlight-color: transparent; }
        button { color: inherit; }
        button:disabled { cursor: default; }
        img { display: block; max-width: 100%; height: auto; }
        a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible,textarea:focus-visible { outline: 2px solid var(--acid); outline-offset: 5px; }
        [hidden] { display: none !important; }
        .wrap { width: min(calc(100% - var(--gutter) * 2), var(--max)); margin-inline: auto; }
        .meta,.eyebrow,.section-index,dt,.pending { font: 400 .8125rem/1.6 var(--mono); }
        .eyebrow,.section-index { text-transform: uppercase; letter-spacing: .06em; }
        .pending { overflow-wrap: anywhere; color: var(--muted); }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
        .skip-link { position: absolute; left: 20px; top: -100px; padding: 12px 20px; background: var(--acid); color: var(--bg); z-index: 20; }
        .skip-link:focus { top: 12px; }
        main:focus { outline: none; }
        section { scroll-margin-top: 24px; }
        .utility { border-bottom: 1px solid var(--line); }
        .utility .wrap { min-height: 38px; display: flex; align-items: center; justify-content: space-between; gap: 16px; color: var(--muted); font: .75rem/1.5 var(--mono); }
        .utility-status { color: var(--acid); }
        .site-header { display: flex; align-items: center; justify-content: space-between; gap: 28px; padding-block: 24px; border-bottom: 2px solid var(--ink); }
        .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; flex-shrink: 0; }
        .brand img { width: 48px; height: 36px; object-fit: contain; filter: grayscale(1) contrast(1.15); }
        .brand-name { font: 400 1.85rem/1 var(--display); text-transform: uppercase; }
        .brand-name small { display: block; font: .625rem/1.5 var(--mono); letter-spacing: .12em; margin-top: 6px; color: var(--muted); }
        .main-nav { display: flex; flex-wrap: wrap; gap: 6px 24px; }
        .main-nav a { min-height: 44px; display: inline-flex; align-items: center; font: .8125rem/1.5 var(--mono); text-decoration: none; color: var(--muted); }
        .main-nav a:hover,.main-nav a[aria-current="location"] { color: var(--acid); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 8px; }
        .action { min-height: 48px; padding: 14px 24px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; border: 1px solid var(--acid); border-radius: 999px; background: var(--acid); color: var(--bg); font: 500 .8125rem/1.5 var(--mono); text-transform: uppercase; text-decoration: none; text-align: center; }
        .action:hover { background: var(--ink); border-color: var(--ink); color: var(--bg); }
        .action.secondary { color: var(--ink); background: transparent; border-color: var(--line); }
        .action.secondary:hover { color: var(--acid); border-color: var(--acid); }
        .text-link { display: inline-flex; align-items: center; min-height: 44px; font: .8125rem/1.5 var(--mono); }
        .text-link:hover { color: var(--acid); }

        /* Portada: tipografía monumental y collage del archivo real. */
        .hero { position: relative; padding-block: 40px 48px; }
        .hero-meta { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 36px; color: var(--orange); }
        .hero-grid { display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,1fr); gap: 40px; align-items: center; }
        .hero-copy h1 span { display: block; }
        .hero-copy h1 .acid-text { color: var(--acid); }
        .hero-description { margin-top: 28px; max-width: 45ch; color: var(--ink); }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
        .registration { position: absolute; width: 16px; height: 16px; border: 1px solid var(--muted); border-radius: 50%; color: var(--muted); font: 16px/13px var(--mono); text-align: center; }
        .registration.tl { top: 12px; left: -8px; }
        .registration.tr { top: 12px; right: -8px; }
        .registration.bl { bottom: 16px; left: -8px; }
        .registration.br { bottom: 16px; right: -8px; }
        .hero-art { position: relative; min-width: 0; }
        .collage { height: clamp(360px, 36vw, 560px); position: relative; background: var(--surface); border: 1px solid var(--line); overflow: hidden; }
        .collage::after { content: ''; position: absolute; inset: 12px; border: 1px solid var(--ink); opacity: .3; pointer-events: none; }
        .collage-main { width: 83%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.4); clip-path: polygon(0 0,100% 0,88% 28%,100% 31%,90% 52%,100% 56%,87% 78%,99% 81%,86% 100%,0 100%); }
        .collage-side { position: absolute; width: 42%; height: 65%; right: -1%; bottom: 8%; object-fit: cover; filter: grayscale(1) contrast(1.5); transform: rotate(6deg); border: 7px solid var(--bg); }
        .art-label { position: absolute; top: 28px; right: -12px; z-index: 2; background: var(--acid); color: var(--bg); border-radius: 999px; padding: 12px 20px; transform: rotate(6deg); font: 500 .8125rem/1.5 var(--mono); }
        .art-stamp { position: absolute; bottom: 24px; left: 20px; z-index: 2; padding: 12px 16px; background: var(--orange); color: var(--bg); font: 400 clamp(1.5rem,2.7vw,2.7rem)/1 var(--display); transform: rotate(-4deg); }
        .art-footer { display: flex; justify-content: space-between; gap: 20px; align-items: center; margin-top: 16px; color: var(--muted); font: .75rem/1.5 var(--mono); }
        .barcode { width: 110px; height: 28px; flex-shrink: 0; fill: var(--ink); }
        .ticker-shell { overflow: hidden; padding: 22px 0 12px; }
        .kinetic-ticker { width: 104%; margin-left: -2%; transform: rotate(-2deg); background: linear-gradient(100deg, var(--acid) 0%, var(--orange) 100%); color: var(--bg); padding: 13px 0; }
        .ticker-track { display: flex; width: max-content; }
        .js .ticker-track { animation: ticker-travel 32s linear infinite; }
        .ticker-copy { display: block; flex-shrink: 0; padding-right: 40px; font: 400 clamp(1.65rem,3vw,2.6rem)/1.15 var(--display); white-space: nowrap; text-transform: uppercase; }
        .is-paused .ticker-track { animation-play-state: paused; }
        .ticker-control { display: flex; justify-content: flex-end; padding-top: 24px; }
        .quiet-button { min-height: 44px; padding: 8px 12px; background: transparent; border: 1px solid var(--line); font: .75rem/1.5 var(--mono); text-transform: uppercase; }
        .quiet-button:hover { border-color: var(--acid); color: var(--acid); }
        @keyframes ticker-travel { to { transform: translateX(-50%); } }

        /* Matriz de servicios y configurador lateral, sin solapamientos. */
        .chapter { margin-top: var(--space); }
        .section-index { display: block; color: var(--orange); margin-bottom: 20px; }
        .section-head { display: grid; grid-template-columns: minmax(0,1.4fr) minmax(0,1fr); gap: 40px; align-items: end; margin-bottom: 40px; }
        .section-head p { max-width: 42ch; }
        #servicios { margin-top: 52px; }
        .service-workspace { display: grid; grid-template-columns: minmax(0,1fr) 290px; gap: 24px; align-items: start; }
        .service-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
        .service-row { border: 1px solid var(--orange); border-radius: 6px; background: var(--surface); min-width: 0; overflow: clip; }
        .service-row:hover,.service-row:focus-within { border-color: var(--acid); }
        .service-row.is-open { border-color: var(--acid); background: var(--surface-raised); }
        .service-toggle { width: 100%; display: grid; grid-template-columns: 48px minmax(0,1fr) auto 24px; gap: 16px; align-items: center; padding: 24px; color: var(--ink); background: transparent; border: 0; text-align: left; }
        .service-toggle:focus-visible { outline-offset: -5px; }
        .service-toggle { scroll-margin-top: 24px; }
        .service-number { color: var(--orange); font: .9375rem/1.4 var(--mono); }
        .service-name { font: 400 clamp(1.3rem,2.05vw,2.1rem)/1.05 var(--display); text-transform: uppercase; }
        .service-compact { font: .6875rem/1.5 var(--mono); text-transform: uppercase; color: var(--muted); }
        .service-indicator { color: var(--orange); font: 1.75rem/1 var(--mono); text-align: center; }
        .is-open .service-number,.is-open .service-indicator { color: var(--acid); }
        .service-panel { display: grid; grid-template-rows: 1fr; }
        .service-panel-inner { overflow: hidden; min-height: 0; }
        .js .service-panel { grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .36s var(--ease), visibility .36s; }
        .js .is-open .service-panel { grid-template-rows: 1fr; visibility: visible; }
        .service-content { border-top: 1px solid var(--line); margin: 0 24px; padding: 26px 0; display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,1fr) minmax(100px,.65fr); gap: 22px; align-items: start; }
        .service-spec { min-width: 0; }
        .service-spec > div + div { margin-top: 18px; }
        dt { color: var(--acid); text-transform: uppercase; font-size: .6875rem; letter-spacing: .05em; margin-bottom: 8px; }
        dd { font-size: 1rem; color: var(--muted); }
        .service-spec ul { margin: 0; padding-left: 16px; }
        .service-spec li + li { margin-top: 5px; }
        .result { border-top: 1px solid var(--line); padding-top: 16px; }
        .terminal { min-width: 0; background: var(--bg); border: 1px solid var(--line); }
        .terminal-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--line); color: var(--muted); font: .625rem/1.5 var(--mono); }
        .terminal pre { margin: 0; padding: 16px 12px; white-space: pre-wrap; overflow-wrap: anywhere; font: .75rem/1.8 var(--mono); color: var(--ink); }
        .code-accent { color: var(--acid); }
        .code-comment { color: var(--muted); }
        .technical-note { margin-top: 10px; font: .6875rem/1.6 var(--mono); }
        .service-visual { min-width: 0; }
        .spec-ring { position: relative; width: 104px; margin: 0 auto; }
        .spec-ring svg { width: 100%; display: block; transform: rotate(-90deg); }
        .spec-ring .ring-track { fill: none; stroke: var(--line); stroke-width: 3; }
        .spec-ring .ring-value { fill: none; stroke: var(--acid); stroke-width: 3; stroke-dasharray: 282.75; }
        .spec-ring strong { position: absolute; inset: 0; display: grid; place-items: center; font: 400 1.7rem/1 var(--display); }
        .ring-caption { text-align: center; color: var(--muted); font: .625rem/1.5 var(--mono); margin-top: 8px; }
        .service-preview { margin-top: 22px; border: 1px solid var(--line); }
        .service-preview img { width: 100%; aspect-ratio: 1; object-fit: cover; filter: grayscale(1) contrast(1.3); }
        .service-preview figcaption { padding: 6px; font: .625rem/1.4 var(--mono); color: var(--muted); }
        .service-tags { display: flex; flex-wrap: wrap; gap: 8px; grid-column: 1 / -1; }
        .service-tags span { padding: 6px 12px; background: var(--acid); color: var(--bg); border-radius: 999px; font: .6875rem/1.5 var(--mono); text-transform: uppercase; }
        .scope-note { margin-top: 24px; font-size: .875rem; }
        .scope-note .pending { display: block; margin-top: 12px; font-size: .75rem; }
        .calculator { position: sticky; top: 24px; max-height: calc(100dvh - 48px); overflow-y: auto; border: 1px solid var(--acid); background: var(--surface-raised); border-radius: 6px; }
        .calculator-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 18px; border-bottom: 1px solid var(--line); }
        .calculator-header h3 { font: 500 .75rem/1.5 var(--mono); color: var(--acid); }
        #calc-toggle { background: none; border: 1px solid var(--line); min-width: 38px; min-height: 38px; font: 1.25rem/1 var(--mono); }
        #calc-toggle:hover { border-color: var(--acid); }
        .calculator-body { padding: 20px 18px; }
        .score-display { display: flex; align-items: baseline; gap: 8px; }
        #scope-score { font: 400 5.5rem/.95 var(--display); color: var(--acid); }
        .score-display small { color: var(--muted); font: .75rem/1.5 var(--mono); }
        .score-caption { display: flex; justify-content: space-between; gap: 12px; margin: 10px 0 20px; color: var(--muted); font: .6875rem/1.6 var(--mono); }
        #score-level { color: var(--acid); }
        .range-field + .range-field { margin-top: 18px; }
        .range-heading { display: flex; justify-content: space-between; gap: 12px; align-items: center; font: .75rem/1.6 var(--mono); }
        .range-heading output { color: var(--acid); flex-shrink: 0; }
        input[type="range"] { appearance: none; width: 100%; height: 28px; margin: 6px 0 0; background: transparent; cursor: pointer; accent-color: var(--acid); }
        input[type="range"]::-webkit-slider-runnable-track { height: 3px; background: var(--line); }
        input[type="range"]::-webkit-slider-thumb { appearance: none; height: 17px; width: 17px; border-radius: 50%; background: var(--acid); margin-top: -7px; border: 2px solid var(--bg); outline: 1px solid var(--acid); }
        input[type="range"]::-moz-range-track { height: 3px; background: var(--line); }
        input[type="range"]::-moz-range-thumb { height: 15px; width: 15px; border: 1px solid var(--bg); background: var(--acid); border-radius: 50%; }
        .calculator-note { margin: 16px 0; font-size: .75rem; }
        .brief-label { display: block; margin-bottom: 8px; color: var(--muted); font: .6875rem/1.5 var(--mono); text-transform: uppercase; }
        #scope-summary { display: block; resize: vertical; min-height: 112px; width: 100%; background: var(--bg); border: 1px solid var(--line); border-radius: 0; padding: 10px; color: var(--ink); font: .75rem/1.6 var(--mono); }
        .calculator .action { width: 100%; margin-top: 14px; font-size: .75rem; padding-inline: 10px; }
        .calculator .text-link { display: flex; justify-content: center; margin-top: 8px; font-size: .75rem; }
        #copy-status { font: .6875rem/1.5 var(--mono); margin-top: 8px; }

        /* El mismo lenguaje editorial continúa en proceso, archivo y contacto. */
        .process-list { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--line); }
        .process-step { display: grid; grid-template-columns: 70px minmax(0,.9fr) minmax(0,1.3fr); gap: 28px; align-items: baseline; padding: 30px 0; border-bottom: 1px solid var(--line); }
        .process-step .meta { color: var(--orange); }
        .process-step h3 { font-size: clamp(1.5rem,2.3vw,2.5rem); }
        .process-pending { margin-top: 20px; }
        .gallery { display: grid; grid-template-columns: repeat(12,minmax(0,1fr)); gap: 36px 24px; }
        .gallery-item { grid-column: span 7; min-width: 0; text-decoration: none; }
        .gallery-item:nth-child(4n + 2),.gallery-item:nth-child(4n + 3) { grid-column: span 5; }
        .gallery-image { padding: 8px; border: 1px solid var(--line); background: var(--surface); }
        .gallery-image img { width: 100%; height: clamp(240px,28vw,400px); object-fit: cover; filter: grayscale(1) contrast(1.15); }
        .gallery-link:hover .gallery-image { border-color: var(--acid); }
        .gallery-caption { display: flex; align-items: end; justify-content: space-between; gap: 16px; padding-top: 18px; }
        .gallery-caption h3 { font-size: clamp(1.5rem,2.6vw,2.7rem); }
        .image-meta { color: var(--orange); display: block; margin-bottom: 8px; font: .6875rem/1.5 var(--mono); }
        .gallery-open-label { color: var(--acid); font: .75rem/1.5 var(--mono); text-decoration: underline; }
        .gallery-footnote { margin-top: 24px; font-size: .875rem; }
        .case-sheet { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.6fr); gap: 40px; padding: 28px; margin-top: 40px; border: 1px solid var(--line); background: var(--surface); }
        .case-sheet h3 { font-size: 2rem; margin-bottom: 16px; }
        .facts > div { padding-block: 16px; border-bottom: 1px solid var(--line); }
        .facts > div:first-child { padding-top: 0; }
        .facts > div:last-child { border-bottom: 0; }
        .studio-layout { display: grid; grid-template-columns: minmax(0,1.4fr) minmax(0,1fr); gap: 64px; padding: 40px; background: var(--surface-raised); border-top: 2px solid var(--orange); }
        .studio-copy { color: var(--ink); max-width: 45ch; font-size: clamp(1rem,1.7vw,1.4rem); }
        .studio-mark { display: flex; align-items: center; gap: 24px; margin-top: 28px; }
        .studio-mark img { width: 120px; height: 80px; object-fit: contain; filter: grayscale(1); }
        .studio-mark span { color: var(--muted); }
        .faq-layout { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.4fr); gap: 64px; }
        .faq-intro p { margin-top: 24px; }
        .faq-list { min-width: 0; border-top: 1px solid var(--orange); }
        .faq-list details { border-bottom: 1px solid var(--line); }
        .faq-list summary { display: flex; justify-content: space-between; align-items: center; gap: 20px; min-height: 76px; padding: 20px 0; list-style: none; cursor: pointer; }
        .faq-list summary::-webkit-details-marker { display: none; }
        .question { font: 400 clamp(1.2rem,1.8vw,1.8rem)/1.15 var(--display); text-transform: uppercase; }
        .faq-state { font: .625rem/1.5 var(--mono); color: var(--orange); }
        .faq-list details[open] .question,.faq-list details[open] .faq-state { color: var(--acid); }
        .when-open { display: none; }
        details[open] .when-open { display: inline; }
        details[open] .when-closed { display: none; }
        .faq-answer { padding-bottom: 24px; }
        .faq-answer .pending { margin-top: 12px; }
        .contact-layout { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(0,1fr); gap: 64px; align-items: end; padding-bottom: 64px; }
        .contact-copy { margin-top: 26px; max-width: 40ch; }
        .contact-channels { border-top: 1px solid var(--acid); }
        .contact-primary { padding: 28px 0; }
        .contact-primary .action { width: 100%; }
        .contact-primary p { margin-top: 12px; font-size: .8125rem; }
        .owner-link { display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 64px; border-top: 1px solid var(--line); text-decoration: none; font: .8125rem/1.5 var(--mono); }
        .owner-link span { color: var(--orange); }
        .owner-link:hover { color: var(--acid); }
        .footer-wordmark { padding: 28px 0; border-block: 1px solid var(--line); font: 400 clamp(3.6rem,17vw,17rem)/.9 var(--display); letter-spacing: -.025em; color: var(--ink); overflow: hidden; }
        .site-footer { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between; padding-block: 24px; color: var(--muted); }
        .image-viewer { width: min(1200px,calc(100vw - 32px)); max-width: none; max-height: calc(100dvh - 32px); padding: 0; border: 1px solid var(--acid); border-radius: 6px; background: var(--bg); color: var(--ink); overflow: auto; }
        .image-viewer::backdrop { background: var(--bg); }
        .viewer-toolbar,.viewer-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; padding: 18px 24px; }
        .viewer-toolbar { border-bottom: 1px solid var(--line); }
        .viewer-toolbar p { font: .8125rem/1.5 var(--mono); }
        .viewer-button { min-height: 44px; padding: 10px 16px; border: 1px solid var(--line); background: var(--surface); font: .8125rem/1.5 var(--mono); }
        .viewer-button:hover { color: var(--bg); background: var(--acid); }
        .viewer-image { width: 100%; height: min(66dvh,740px); object-fit: contain; }
        .viewer-bottom h2 { font-size: 2rem; }
        .viewer-controls { display: flex; gap: 12px; }
        noscript p { padding: 14px 20px; border: 1px solid var(--orange); margin-bottom: 20px; }
        @media (max-width: 1180px) {
            .site-header { align-items: flex-start; }
            .main-nav { justify-content: flex-end; gap: 0 16px; max-width: 600px; }
            .hero-grid { gap: 28px; }
            .service-compact { display: none; }
            .service-toggle { grid-template-columns: 40px minmax(0,1fr) 24px; gap: 12px; padding: 20px; }
            .service-content { grid-template-columns: minmax(0,1.3fr) minmax(0,1fr); margin-inline: 20px; }
            .service-visual { grid-column: 2; display: flex; align-items: center; gap: 12px; }
            .service-spec { grid-row: span 2; }
            .service-preview { display: none; }
        }
        @media (max-width: 960px) {
            .hero-grid { grid-template-columns: minmax(0,1.1fr) minmax(0,1fr); }
            h1 { font-size: clamp(4rem,9vw,6rem); }
            .art-label { right: -6px; padding: 10px 14px; font-size: .625rem; }
            .service-workspace { grid-template-columns: minmax(0,1fr); }
            .calculator { position: static; max-height: none; }
            .calculator-body { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 0 36px; }
            .calc-score-group { grid-column: 1; }
            .calc-fields { grid-column: 2; grid-row: 1 / span 2; }
            .calc-brief { grid-column: 1 / -1; }
            .calculator-note { max-width: 35ch; }
            .service-content { grid-template-columns: minmax(0,1.3fr) minmax(0,1fr) 110px; }
            .service-spec { grid-row: auto; }
            .service-visual { grid-column: auto; display: block; }
            .service-preview { display: block; }
        }
        @media (max-width: 700px) {
            .utility .wrap { font-size: .625rem; }
            .utility-extra { display: none; }
            .site-header { display: block; padding-block: 20px 12px; }
            .main-nav { justify-content: flex-start; gap: 0 18px; margin-top: 16px; }
            .main-nav a { font-size: .75rem; }
            .hero { padding-top: 30px; }
            .hero-meta { font-size: .625rem; gap: 12px; margin-bottom: 28px; }
            .hero-meta span:last-child { display: none; }
            .hero-grid,.section-head,.case-sheet,.studio-layout,.faq-layout,.contact-layout { grid-template-columns: minmax(0,1fr); gap: 30px; }
            h1 { font-size: clamp(4rem,14.2vw,6.5rem); }
            .hero-art { margin-top: 12px; }
            .collage { height: 370px; }
            .art-label { font-size: .75rem; }
            .art-stamp { font-size: 2rem; }
            .section-head { margin-bottom: 28px; }
            .service-toggle { padding: 20px 16px; grid-template-columns: 34px minmax(0,1fr) 22px; gap: 8px; }
            .service-name { font-size: 1.45rem; }
            .service-number { font-size: .8125rem; }
            .service-content { margin-inline: 16px; grid-template-columns: minmax(0,1fr); gap: 22px; }
            .service-visual { display: flex; align-items: center; justify-content: space-around; gap: 24px; }
            .service-preview { width: 110px; margin-top: 0; }
            .service-tags { grid-column: auto; }
            .calculator-body { display: block; padding: 20px; }
            .calc-fields { margin-top: 24px; }
            .calculator-note { max-width: none; }
            .process-step { grid-template-columns: 30px minmax(0,1fr); gap: 16px; }
            .process-step p { grid-column: 2; }
            .gallery { grid-template-columns: minmax(0,1fr); }
            .gallery-item,.gallery-item:nth-child(n) { grid-column: auto; }
            .gallery-image img { height: auto; aspect-ratio: 16/10; }
            .case-sheet,.studio-layout { padding: 24px 20px; }
            .studio-mark { gap: 16px; }
            .studio-mark img { width: 90px; }
            .faq-list summary { gap: 12px; }
            .viewer-toolbar,.viewer-bottom { padding: 12px 16px; }
            .viewer-image { height: auto; max-height: 55dvh; }
            .viewer-controls { width: 100%; justify-content: space-between; }
        }
        @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            .js #kinetic-ticker:not(.is-running) .ticker-track { animation: none; }
            .js .service-panel { transition: none; }
        }
'''

head = '''<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="CloudCore: plugins, servidores, mecánicas y soporte técnico para estudios que producen eventos de Minecraft. Define tu alcance y hablemos en Discord.">
    <meta name="theme-color" content="#0A0A0A">
    <title>CloudCore — Sistemas para eventos de Minecraft</title>
    <link rel="icon" href="/static/images/cloudcore-mark.png" type="image/png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Anton&amp;family=Inter:wght@400;500&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap" rel="stylesheet">
    <style>''' + css + '''
    </style>
</head>
<body>
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <div class="utility"><div class="wrap"><span class="utility-status" id="interface-status" title="Estado de la interfaz de esta página">STATUS // READY</span><span>ESTUDIO TÉCNICO / MINECRAFT</span><span class="utility-extra">04 ÁREAS // STUDIO TO STUDIO</span></div></div>
    <header class="site-header wrap">
        <a class="brand" href="#inicio" aria-label="CloudCore, inicio"><img src="/static/images/cloudcore-mark.png" width="1536" height="1024" alt=""><span class="brand-name">CloudCore<small>EVENT SYSTEMS / ESTUDIO TÉCNICO</small></span></a>
        <nav class="main-nav" aria-label="Navegación principal">
            <a href="#inicio" aria-current="location">Inicio</a><a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a href="#proyectos">Proyectos</a><a href="#estudio">El estudio</a><a href="#preguntas">Preguntas</a><a href="#contacto">Contacto</a>
        </nav>
    </header>
    <main id="contenido" tabindex="-1">
        <section class="hero wrap" id="inicio" aria-labelledby="titulo-inicio">
            <span class="registration tl" aria-hidden="true">+</span><span class="registration tr" aria-hidden="true">+</span><span class="registration bl" aria-hidden="true">+</span><span class="registration br" aria-hidden="true">+</span>
            <div class="hero-meta meta"><span>01 // INGENIERÍA PARA TU EVENTO</span><span>PLUGINS / SERVIDORES / MECÁNICAS</span></div>
            <div class="hero-grid">
                <div class="hero-copy">
                    <h1 id="titulo-inicio"><span>Eventos.</span><span>Reglas</span><span class="acid-text">propias.</span></h1>
                    <p class="hero-description">Tu estudio diseña la experiencia. CloudCore desarrolla los plugins, configura el servidor y conecta las mecánicas que la hacen jugable en Minecraft.</p>
                    <div class="hero-actions"><a class="action" href="#servicios">Explorar servicios</a><a class="action secondary" href="#contacto">Hablemos del evento</a></div>
                </div>
                <figure class="hero-art">
                    <div class="collage"><img class="collage-main" src="/static/images/caverna-cian.png" width="1366" height="768" fetchpriority="high" alt="Caverna de Minecraft con un recorrido central y formaciones de piedra"><img class="collage-side" src="/static/images/fortaleza-exterior.png" width="1919" height="1079" alt="Detalle de una fortaleza de Minecraft" aria-hidden="true"><span class="art-label">MINECRAFT // CUSTOM SYSTEMS</span><span class="art-stamp">Del concepto<br>al servidor.</span></div>
                    <figcaption class="art-footer"><span>ARCHIVO VISUAL / CLOUDCORE<br>ESCENARIOS PARA IMAGINAR EL EVENTO</span><svg class="barcode" viewBox="0 0 110 28" aria-hidden="true"><path d="M0 0h3v28H0zM6 0h1v28H6zM10 0h5v28h-5zM18 0h2v28h-2zM24 0h1v28h-1zM28 0h4v28h-4zM35 0h2v28h-2zM41 0h6v28h-6zM50 0h1v28h-1zM55 0h3v28h-3zM62 0h2v28h-2zM67 0h5v28h-5zM76 0h1v28h-1zM80 0h3v28h-3zM87 0h2v28h-2zM93 0h5v28h-5zM102 0h2v28h-2zM108 0h2v28h-2z"/></svg></figcaption>
                </figure>
            </div>
        </section>
        <div class="ticker-shell">
            <p class="sr-only">Plugins, servidores, mecánicas y soporte. Desarrollo técnico para eventos de Minecraft.</p>
            <div class="kinetic-ticker" id="kinetic-ticker" aria-hidden="true"><div class="ticker-track"><span class="ticker-copy">PLUGINS // SERVIDORES ★ MECÁNICAS // SOPORTE ★ TUS REGLAS, NUESTRO CÓDIGO // </span><span class="ticker-copy">PLUGINS // SERVIDORES ★ MECÁNICAS // SOPORTE ★ TUS REGLAS, NUESTRO CÓDIGO // </span></div></div>
            <div class="ticker-control wrap"><button class="quiet-button" id="ticker-toggle" type="button" aria-pressed="false">Pausar cinta</button></div>
        </div>
'''

services_info = [
    ('plugins', '01', 'Desarrollo de plugins', 'CÓDIGO / CONFIG', ['Lógica a medida','Configuración','Documentación'], '<span class="code-comment"># Esquema de ejemplo</span>\nevento:\n  <span class="code-accent">reglas:</span> propias\n  plugin:\n    funciones: acordadas\n    ajustes: editables\n  estado: por_definir', 'caverna-cian.png'),
    ('servidores', '02', 'Configuración de servidores', 'ENTORNO / AJUSTES', ['Servidor','Dependencias','Puesta en marcha'], '<span class="code-comment"># Arquitectura ilustrativa</span>\n<span class="code-accent">servidor</span>\n  ├─ versión acordada\n  ├─ plugins\n  │  └─ dependencias\n  └─ configuración\n     └─ pruebas', 'fortaleza-exterior.png'),
    ('mecanicas', '03', 'Creación de mecánicas', 'REGLAS / ESTADOS', ['Reglas','Interacciones','Escenarios de prueba'], '<span class="code-comment"># Flujo ilustrativo</span>\nESPERA\n  ↓ iniciar\n<span class="code-accent">RONDA_ACTIVA</span>\n  ↓ evaluar reglas\nRESULTADO\n  ↓ reiniciar\nESPERA', 'sala-prismarina.png'),
    ('soporte', '04', 'Soporte técnico para eventos', 'OPERACIÓN / APOYO', ['Cobertura acordada','Coordinación','Incidencias'], '<span class="code-comment"># Protocolo ilustrativo</span>\nincidencia:\n  <span class="code-accent">registrar</span>\n  evaluar_impacto\n  coordinar_respuesta\n  intervenir\n  documentar_resultado', 'arena-interior.png'),
]
old_services=section('servicios')
service_rows=[]
for index,(slug,number,title,compact,tags,code,preview) in enumerate(services_info):
    spec=re.search(r'<article class="service-row" aria-labelledby="servicio-'+slug+r'">[\s\S]*?(<dl class="service-spec">[\s\S]*?</dl>)',old_services).group(1)
    expanded=index==0
    service_rows.append(f'''
                    <li><article class="service-row{' is-open' if expanded else ''}" aria-labelledby="servicio-{slug}">
                        <h3 id="servicio-{slug}"><button class="service-toggle" type="button" aria-expanded="true" aria-controls="panel-{slug}"><span class="service-number" aria-hidden="true">{number} /</span><span class="service-name">{title}</span><span class="service-compact" aria-hidden="true">{compact}</span><span class="service-indicator" aria-hidden="true">{'^' if expanded else '+'}</span></button></h3>
                        <div class="service-panel" id="panel-{slug}" role="region" aria-labelledby="servicio-{slug}"><div class="service-panel-inner"><div class="service-content">
                            {spec}
                            <div><div class="terminal"><div class="terminal-top"><span>CLOUDCORE / {slug.upper()}</span><span aria-hidden="true">[ ]</span></div><pre><code>{code}</code></pre></div><p class="technical-note">Esquema ilustrativo. La implementación se define con tu estudio.</p></div>
                            <div class="service-visual"><div><div class="spec-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="ring-track" cx="50" cy="50" r="45"/><circle class="ring-value" cx="50" cy="50" r="45"/></svg><strong>100%</strong></div><p class="ring-caption">FICHA / 3 DE 3 CAMPOS<br>Problema · Entrega · Objetivo</p></div><figure class="service-preview"><img src="/static/images/{preview}" width="1366" height="768" loading="lazy" alt="Detalle visual de un escenario de Minecraft"><figcaption>CONTEXTO VISUAL</figcaption></figure></div>
                            <div class="service-tags">{''.join('<span>'+escape(t)+'</span>' for t in tags)}</div>
                        </div></div></div>
                    </article></li>''')

services='''
        <section class="chapter wrap" id="servicios" aria-labelledby="titulo-servicios">
            <div class="section-head"><div><span class="section-index">CAPACIDADES / CUATRO FRENTES DE TRABAJO</span><h2 id="titulo-servicios">02 // Servicios</h2></div><p>Elige dónde necesita apoyo tu estudio. Abre cada área para revisar el problema, los entregables y el objetivo técnico.</p></div>
            <noscript><p>Las fichas están desplegadas. Activa JavaScript para utilizar el configurador y los controles de la cinta.</p></noscript>
            <div class="service-workspace">
                <div><ol class="service-list">''' + ''.join(service_rows) + '''
                </ol><p class="scope-note">Versiones, dependencias y cobertura se acuerdan por proyecto. Esta es una base de entregables para definir el encargo.<span class="pending">[COMPLETAR: VALIDAR LOS ENTREGABLES Y CONDICIONES REALES DE CLOUDCORE]</span></p></div>
                <aside class="calculator" id="calculator" aria-labelledby="calculator-title">
                    <div class="calculator-header"><h3 id="calculator-title">SCORE / ALCANCE</h3><button id="calc-toggle" type="button" aria-controls="calculator-body" aria-expanded="true" aria-label="Minimizar configurador">−</button></div>
                    <div class="calculator-body" id="calculator-body">
                        <div class="calc-score-group"><div class="score-display"><output id="scope-score" for="scope-range complexity-range weeks-range">40</output><small>/ 100</small></div><div class="score-caption"><span>ÍNDICE ORIENTATIVO</span><span id="score-level">Intermedio</span></div></div>
                        <div class="calc-fields">
                            <div class="range-field"><div class="range-heading"><label for="scope-range">Alcance / mecánicas</label><output id="scope-value" for="scope-range">4</output></div><input id="scope-range" type="range" min="1" max="12" step="1" value="4"></div>
                            <div class="range-field"><div class="range-heading"><label for="complexity-range">Complejidad</label><output id="complexity-value" for="complexity-range">3 / 5</output></div><input id="complexity-range" type="range" min="1" max="5" step="1" value="3"></div>
                            <div class="range-field"><div class="range-heading"><label for="weeks-range">Semanas objetivo</label><output id="weeks-value" for="weeks-range">6</output></div><input id="weeks-range" type="range" min="1" max="12" step="1" value="6"></div>
                        </div>
                        <p class="calculator-note">Una referencia para preparar tu consulta. El presupuesto y la viabilidad del plazo se revisan con el estudio.</p>
                        <div class="calc-brief"><label class="brief-label" for="scope-summary">Tu punto de partida</label><textarea id="scope-summary" rows="5" readonly>CloudCore / Consulta de alcance\n4 mecánicas · Complejidad 3/5\n6 semanas objetivo\nÍndice orientativo: 40/100.\nPresupuesto y plazo por revisar.</textarea><button class="action" id="copy-brief" type="button">Copiar resumen</button><p id="copy-status" role="status" aria-live="polite"></p><a class="text-link" href="https://discord.gg/vZCk9dtVU" target="_blank" rel="noopener noreferrer">Consultar en Discord</a></div>
                        <output id="calc-live" class="sr-only" aria-live="polite" aria-atomic="true"></output>
                    </div>
                </aside>
            </div>
        </section>
'''

process=section('proceso').replace('class="chapter"','class="chapter wrap"').replace('02 / Proceso','03 // MÉTODO').replace('Antes de desarrollar,<br><em>definir.</em>','Primero, las reglas.<br><em>Después, el código.</em>')
projects=section('proyectos').replace('class="chapter"','class="chapter wrap"').replace('03 / Proyectos','04 // ARCHIVO VISUAL').replace('El trabajo,<br><em>con su contexto.</em>','Dentro del<br><em>universo Minecraft.</em>')
studio=section('estudio').replace('class="chapter"','class="chapter wrap"').replace('04 / El estudio','05 // EL ESTUDIO').replace('Un estudio técnico.<br><em>Del lado de tu equipo.</em>','Tu equipo creativo.<br><em>Nuestro frente técnico.</em>')
faq=section('preguntas').replace('class="chapter"','class="chapter wrap"').replace('05 / Preguntas frecuentes','06 // PREGUNTAS FRECUENTES').replace('Antes de<br><em>decidir.</em>','Sin puntos<br><em>ciegos.</em>')

contact='''
        <section class="chapter wrap" id="contacto" aria-labelledby="titulo-contacto">
            <span class="section-index">07 // CONTACTO DIRECTO</span>
            <div class="contact-layout"><div><h2 id="titulo-contacto">Tu próximo evento<br><em>empieza aquí.</em></h2><p class="contact-copy">Cuéntanos qué estás preparando, cuándo debe estar listo y qué necesita tu estudio. Puedes traer el resumen del configurador para iniciar la conversación.</p></div>
                <div class="contact-channels"><div class="contact-primary"><a class="action" href="https://discord.gg/vZCk9dtVU" target="_blank" rel="noopener noreferrer">Hablemos en Discord</a><p>Servidor del estudio / CloudCore</p></div><a class="owner-link" href="https://discord.com/users/823903743342542889" target="_blank" rel="noopener noreferrer"><span>01 / OWNER</span>Abrir perfil de Discord</a><a class="owner-link" href="https://discord.com/users/1286861972205207584" target="_blank" rel="noopener noreferrer"><span>02 / OWNER</span>Abrir perfil de Discord</a></div>
            </div>
        </section>
    </main>
    <div class="footer-wordmark wrap" aria-hidden="true">CLOUDCORE®</div>
    <footer class="site-footer wrap"><span class="meta">ESTUDIO TÉCNICO / EVENTOS DE MINECRAFT</span><a class="text-link" href="#inicio">Volver al inicio</a></footer>
'''
# A decorative wordmark must not claim a registered trademark.
contact=contact.replace('CLOUDCORE®','CLOUDCORE')
dialog=re.search(r'<dialog\b[\s\S]*?</dialog>',original).group(0)
script_path=Path('backups/acid-v5-script.js')
script=script_path.read_text(encoding='utf-8-sig') if script_path.exists() else re.search(r'<script>([\s\S]*?)</script>',original).group(1)
document=head+services+'\n'+process+'\n'+projects+'\n'+studio+'\n'+faq+contact+'\n'+dialog+'\n    <script>\n'+script+'\n    </script>\n</body>\n</html>\n'
Path('templates/index.html').write_text(document,encoding='utf-8')
print('Interfaz escrita:',len(document),'caracteres. JS nuevo:',script_path.exists())
