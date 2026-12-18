const Settings = require('../models/Settings');

const apiKeyAuth = async (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'];
    
    if (!apiKey) {
      return res.status(401).json({ 
        success: false, 
        error: 'API key required. Include X-API-Key header.' 
      });
    }

    const settings = await Settings.findOne();
    if (!settings || !settings.api || !settings.api.keys) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid API key' 
      });
    }

    const validKey = settings.api.keys.find(k => k.key === apiKey && k.isActive !== false);
    
    if (!validKey) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid or inactive API key' 
      });
    }

    // Update last used timestamp
    validKey.lastUsed = new Date();
    await settings.save();

    req.apiKey = validKey;
    next();
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'API key validation failed' 
    });
  }
};

module.exports = apiKeyAuth;
