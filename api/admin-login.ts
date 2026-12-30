export default function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const configuredPin = process.env.ADMIN_PIN;
  if (!configuredPin) return res.status(503).json({ error: 'Admin PIN is not configured' });
  const suppliedPin = String(req.body?.pin ?? '');
  if (suppliedPin.length !== configuredPin.length || suppliedPin !== configuredPin) {
    return res.status(401).json({ error: 'Invalid PIN' });
  }
  return res.status(200).json({ authenticated: true });
}
