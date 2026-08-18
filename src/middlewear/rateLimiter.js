import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        const limitPromise = ratelimit.limit("my-limit-key");
        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Upstash rate limit timeout")), 2000)
        );
        const { success } = await Promise.race([limitPromise, timeoutPromise]);
        if (!success) {
            return res.status(429).json({ message: "Too many requests, please try again later." });
        }
        next();
    } catch (error) {
        console.error("Error or timeout while checking rate limit, bypassing check:", error.message);
        next();
    }
}

export default rateLimiter;