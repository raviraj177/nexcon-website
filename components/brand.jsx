import { cloneElement, isValidElement } from 'react';

// Sets the name "NexCon" in Poppins wherever it appears inside a line of text.
export function nx(node) {
  if (typeof node === 'string') {
    if (!node.includes('NexCon')) return node;
    return node.split(/(NexCon)/).map((s, i) => (s === 'NexCon' ? <span key={i} className="nx">{s}</span> : s));
  }
  if (isValidElement(node) && typeof node.props.children === 'string' && node.props.children.includes('NexCon')) {
    return cloneElement(node, undefined, nx(node.props.children));
  }
  return node;
}
