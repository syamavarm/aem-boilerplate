/* LLM Apps form preview, generated: sha256=9406ae65f63ef1ceb6f36aefb8dbee948de337bcfd7c059414bee6ec36d7d0a0 */
// Loaded by the action-slug alias in the existing widget preview harness for native-embed forms.
// The form runs live, exactly as in the runtime widget: its own document hosts the branch adapter,
// and this harness answers the SDK handshake in place of the MCP host.
export function mountNativeFormPreview(block, bridge, url) {
  const frame = document.createElement('iframe');
  frame.title = 'Form preview';
  frame.style.cssText = 'display:block;width:100%;height:0;border:0';
  const attribute = String(url).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  frame.srcdoc = '<!DOCTYPE html><html><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">'
    + `</head><body><aem-embed url="${attribute}"></aem-embed></body></html>`;
  // The frame inherits the harness CSP (per-response nonce + 'strict-dynamic'), which blocks parser-inserted
  // scripts. A script created by this trusted module is not parser-inserted, so the policy admits it.
  frame.addEventListener('load', () => {
    const adapter = frame.contentDocument.createElement('script');
    adapter.type = 'module';
    adapter.src = new URL('/scripts/aem-form-embed.js', location.origin).href;
    frame.contentDocument.head.append(adapter);
  }, { once: true });

  const reply = (id, result) => frame.contentWindow.postMessage({ jsonrpc: '2.0', id, result }, '*');
  const onMessage = (event) => {
    const msg = event.data;
    if (event.source !== frame.contentWindow || msg?.jsonrpc !== '2.0' || typeof msg.method !== 'string') return;
    if (msg.method === 'ui/notifications/size-changed') {
      const height = Math.ceil(Number(msg.params?.height) || 0);
      frame.style.height = `${height}px`;
      window.parent.postMessage({ type: 'wb-height', height }, '*');
    } else if (msg.id !== undefined && msg.method === 'ui/initialize') {
      reply(msg.id, {
        protocolVersion: msg.params?.protocolVersion,
        hostInfo: { name: 'LLM Apps widget preview', version: '1.0.0' },
        hostCapabilities: {},
        hostContext: { ...bridge.hostContext, preview: false, displayMode: 'inline' },
      });
    } else if (msg.id !== undefined) {
      reply(msg.id, {});
    }
  };
  window.addEventListener('message', onMessage);
  block.closest('#wp-stage').replaceChildren(frame);
  return frame;
}

export default function decorate(block, bridge) {
  if (bridge?.hostContext?.preview !== true) return;
  mountNativeFormPreview(block, bridge, "https://www.securbankdemo.com/content/forms/af/securebank/credit-card#form-id=L2NvbnRlbnQvZm9ybXMvYWYvc2VjdXJlYmFuay9jcmVkaXQtY2FyZA%3D%3D");
}
