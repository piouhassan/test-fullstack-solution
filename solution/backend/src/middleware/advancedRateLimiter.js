const { createClient } = require("redis");

const redis = createClient({
    url: process.env.REDIS_URL,
});

redis.connect().catch(console.error);

const RATE_CONFIG = {
    strict: { limit: 10, window: 60 },
    normal: { limit: 60, window: 60 },
    loose: { limit: 200, window: 60 },
};

const BAN_LIMIT = 5;
const BAN_WINDOW = 15 * 60;
const BAN_DURATION = 30 * 60;

function advancedRateLimiter(level = "normal") {
    const config = RATE_CONFIG[level];
    if (!config) throw new Error("Invalid rate limit level: " + level);

    return async (req, res, next) => {
        const ip = req.ip;

        const keyBase =`rl:ip:${ip}`;
        const keyCount = `${keyBase}:count:${level}`;
        const keyBan = `ban:ip:${ip}`;
        const keyViolations = `violations:ip:${ip}`;

        try {
            const isBanned = await redis.get(keyBan);
            if (isBanned) {
                await logBlockedRequest(req);
                const ttl = await redis.ttl(keyBan);
                return res.status(429).json({
                    message: "Votre IP est temporairement bloquée.",
                    ban_remaining_seconds: ttl,
                });
            }

            const currentCount = await redis.incr(keyCount);

            if (currentCount === 1) {
                await redis.expire(keyCount, config.window);
            }

            const remaining = config.limit - currentCount;
            const reset = await redis.ttl(keyCount);


            res.setHeader("X-RateLimit-Limit", config.limit);
            res.setHeader("X-RateLimit-Remaining", Math.max(remaining, 0));
            res.setHeader("X-RateLimit-Reset", reset);


            if (currentCount > config.limit) {
                await redis.incr(keyViolations);
                await redis.expire(keyViolations, BAN_WINDOW);

                const violations = Number(await redis.get(keyViolations) || "0");


                if (violations >= BAN_LIMIT) {
                    await redis.set(keyBan, "1");
                    await redis.expire(keyBan, BAN_DURATION);
                }

                await logBlockedRequest(req);

                return res.status(429).json({
                    message: "Limite de requêtes atteinte.",
                    retry_after_seconds: reset,
                });
            }

            next();
        } catch (e) {
            console.error("[RateLimiter] Error:", e);
            next();
        }
    };
}

async function logBlockedRequest(req) {
    console.log(`[RateLimit BLOCKED] IP=${req.ip} | URL=${req.originalUrl} | ${new Date().toISOString()}`);
}

module.exports = advancedRateLimiter;
