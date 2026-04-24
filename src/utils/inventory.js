const { kv } = require('@vercel/kv');

async function inventory(componentId) {
  const history = await kv.get(`component:${componentId}:history`);
  return {
    componentId,
    history
  };
}

module.exports = inventory;
