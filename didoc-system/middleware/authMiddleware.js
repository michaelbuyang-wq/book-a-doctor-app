const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'didoc_super_secret_key_2026';

const protect = (roles = []) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Akses ditolak. Silakan login terlebih dahulu.' });
    }

    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Anda tidak memiliki hak akses untuk fitur ini.' });
      }
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ message: 'Sesi tidak valid atau telah berakhir.' });
    }
  };
};

module.exports = { protect, JWT_SECRET };
