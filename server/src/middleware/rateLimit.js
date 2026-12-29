// In-memory limiter: enough for one server instance.
module.exports = (max = 20, windowMs = 15 * 60 * 1000) => {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
    let entry = hits.get(req.ip);
    if (!entry || entry.reset < now) hits.set(req.ip, (entry = { count: 0, reset: now + windowMs }));
    if (++entry.count > max) return res.status(429).json({ success: false, message: "Too many attempts. Try again in 15 minutes." });
    next();
  };
};
