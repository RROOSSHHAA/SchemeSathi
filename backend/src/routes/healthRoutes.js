import { Router } from 'express';
import { serviceStatus, env } from '../config/env.js';
import { supabase } from '../config/supabase.js';

const router = Router();
let cachedDbStatus = { checkedAt: 0, connected: false, error: null };
const DB_CHECK_TTL_MS = 60 * 1000;

router.get('/', async (req, res) => {
  const database = {
    configured: serviceStatus.supabase,
    connected: false,
    table: 'schemes',
    error: null
  };

  if (supabase && env.NODE_ENV !== 'test') {
    const now = Date.now();
    if (now - cachedDbStatus.checkedAt < DB_CHECK_TTL_MS) {
      database.connected = cachedDbStatus.connected;
      database.error = cachedDbStatus.error;
    } else {
      try {
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Supabase health check timed out')), 1200)
        );
        const queryPromise = supabase.from('schemes').select('code', { head: true, count: 'exact' });
        const { error } = await Promise.race([queryPromise, timeoutPromise]);
        database.connected = !error;
        database.error = error ? error.message : null;
      } catch (err) {
        database.connected = false;
        database.error = err.message;
      }
      cachedDbStatus = { checkedAt: now, connected: database.connected, error: database.error };
    }
  }

  // SchemeSathi operates with DemoShield resilient cache even if Supabase is offline/unconfigured
  res.status(200).json({
    success: true,
    data: {
      service: 'SchemeSathi AI API',
      status: 'operational',
      mode: database.connected ? 'supabase_live' : 'demoshield_resilient',
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
      database: {
        provider: 'Supabase (PostgreSQL)',
        configured: serviceStatus.supabase,
        connected: database.connected,
        error: database.error || null
      },
      integrations: {
        database_configured: serviceStatus.supabase,
        database_admin_configured: serviceStatus.supabaseServiceRole,
        serpapi_configured: serviceStatus.serpApi,
        yousearch_configured: serviceStatus.youSearch,
        nexconn_configured: serviceStatus.nexconn,
        ollama_configured: serviceStatus.ollama
      }
    }
  });
});

export default router;
