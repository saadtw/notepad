// import rateLimit from "../config/upstash.js";

// const rateLimiter = async (req, res, next) => {
//     try {
//         const {success} = await rateLimit.limit("my-limmiy-key");
//         if(!success) return res.status(429).json({
//             message:"You are Rate limited"
//         });
//         next();
//     } catch (error) {
//         console.log("Rate limiter error",error);
//         next(error);
//     }
// }

// export default rateLimiter;