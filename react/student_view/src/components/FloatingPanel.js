/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * Settings card floating over the model. The learner drags it by its header
 * (mouse, pen or finger) to uncover the part of the model they look at, as with
 * the react-three-gui panel of the Koa version; it never leaves the stage.
 */
import React, { useCallback, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

// Same as --robbo-stl-gap in index.css: the distance kept from the stage edges.
const GAP = 12;

const within = (value, min, max) => Math.max(min, Math.min(value, max));

function FloatingPanel({ title, stageRef, stageWidth, offset, onMove, children }) {
  const panelRef = useRef(null);
  const drag = useRef(null);
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  // Offset that keeps the whole card inside the stage (top edge first if it is too tall).
  const clamp = useCallback(
    next => {
      const stage = stageRef.current;
      const panel = panelRef.current;
      if (!stage || !panel) return next;
      const s = stage.getBoundingClientRect();
      const p = panel.getBoundingClientRect();
      const left = p.left - offsetRef.current.x;
      const top = p.top - offsetRef.current.y;
      return {
        x: within(next.x, s.left + GAP - left, s.right - GAP - left - p.width),
        y: within(next.y, s.top + GAP - top, s.bottom - GAP - top - p.height),
      };
    },
    [stageRef],
  );

  // The stage shrinks with the window: pull the card back inside.
  useEffect(() => {
    const next = clamp(offsetRef.current);
    if (next.x !== offsetRef.current.x || next.y !== offsetRef.current.y) onMove(next);
  }, [stageWidth, clamp, onMove]);

  const onPointerDown = event => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, from: offsetRef.current };
  };

  const onPointerMove = event => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    onMove(clamp({ x: d.from.x + event.clientX - d.x, y: d.from.y + event.clientY - d.y }));
  };

  const onPointerEnd = event => {
    if (drag.current && drag.current.id === event.pointerId) drag.current = null;
  };

  return (
    <div className="robbo-stl__float" ref={panelRef} style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}>
      <div
        className="robbo-stl__float-head"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <span className="robbo-stl__grip" aria-hidden="true" />
        {title}
      </div>
      {children}
    </div>
  );
}

FloatingPanel.propTypes = {
  title: PropTypes.string.isRequired,
  stageRef: PropTypes.shape({ current: PropTypes.object }).isRequired,
  stageWidth: PropTypes.number.isRequired,
  offset: PropTypes.shape({ x: PropTypes.number, y: PropTypes.number }).isRequired,
  onMove: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default FloatingPanel;
