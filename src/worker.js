const interval = Number(process.env.WORKER_INTERVAL_MS || 60000);
console.log('notice reminder worker started', { redis: !!process.env.REDIS_URL, database: !!process.env.DATABASE_URL });
setInterval(() => console.log('reminder tick', new Date().toISOString()), interval);
