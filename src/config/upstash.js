import {RateLimiter} from '@upstash/ratelimit';
import {Redis} from '@upstash/redis';

import dotenv from 'dotenv';

dotenv.config();

// create a ratelimiter that allows 5 requests per 10 seconds

const ratelimit = new RateLimiter({
    redis: Redis.fromEnv(),
    limiter: RateLimit.slidingWindow(5, '10 s'),
});

export default ratelimit;