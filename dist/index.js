import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextHoverRevealHero(props) {
    const { rootRef, reducedMotion, items = 'Brand identity | from logo to ledger\nMotion design | shipped without crunch', idleLoop = false, textColor = '#ffffff', revealColor = '#5b8def', fontSize = 64, headingFontFamily = 'Inter', headingFontWeight = '700', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '700';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const parsed = React.useMemo(() => String(items || '').split('\n').map((l) => {
        const parts = l.split('|').map((p) => p.trim());
        if (!parts[0])
            return null;
        // Format: `label | reveal | href` — third field optional. When set
        // the row renders as an <a>, otherwise as a <div>.
        return { label: parts[0], reveal: parts[1] || '', href: parts[2] || '' };
    }).filter(Boolean), [items]);
    const [hoverIdx, setHoverIdx] = React.useState(-1);
    // idleLoop off → autoIdx stays at -1 so no row is in the revealed
    // state until a real pointer hover fires.
    const [autoIdx, setAutoIdx] = React.useState(idleLoop ? 0 : -1);
    const t = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (!idleLoop) {
            if (autoIdx !== -1)
                setAutoIdx(-1);
            return;
        }
        if (reducedMotion || hoverIdx >= 0 || parsed.length === 0)
            return;
        t.current += delta;
        const slot = Math.floor((t.current / 2.4) % parsed.length);
        if (slot !== autoIdx)
            setAutoIdx(slot);
    });
    const activeIdx = hoverIdx >= 0 ? hoverIdx : autoIdx;
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-thr-wrap", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(18, fontSize)}px` }, children: parsed.map((it, i) => {
                        const cls = `crazygl-thr-row ${i === activeIdx ? 'is-active' : ''}`;
                        const content = (_jsxs(_Fragment, { children: [_jsx("span", { className: "crazygl-thr-default", style: { color: textColor }, children: it.label }), _jsx("span", { className: "crazygl-thr-reveal", style: { color: revealColor }, children: it.reveal || it.label })] }));
                        return it.href ? (_jsx("a", { className: cls, href: it.href, onPointerEnter: () => setHoverIdx(i), onPointerLeave: () => setHoverIdx(-1), target: /^https?:/i.test(it.href) ? '_blank' : undefined, rel: /^https?:/i.test(it.href) ? 'noreferrer noopener' : undefined, children: content }, i)) : (_jsx("div", { className: cls, onPointerEnter: () => setHoverIdx(i), onPointerLeave: () => setHoverIdx(-1), children: content }, i));
                    }) }) })] }));
}
export default function TextHoverReveal(props) { return _jsx(CrazyGLWrapper, { hero: TextHoverRevealHero, metadata: metadata, ...props }); }
export { metadata };
