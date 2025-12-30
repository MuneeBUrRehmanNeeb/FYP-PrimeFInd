import { verifyToken } from "../controllers/JWT.js";

function verifyingToken(req, res, next) {
  return (req, res, next) => {
    try {
      const bearerToken = req.headers["authorization"];
      console.log("bearerToken", bearerToken);
      if (!bearerToken) {
        return res.status(500).send("not authenticated");
      }
      const token = bearerToken.split("Bearer ")[1];
      const user = verifyToken(token);
      if (user) {
        req.user = user;
      }
      if (!user) return res.status(500).send("not authenticated");
      return next();
    } catch (error) {
      res.status(500).send(error.message);
    }
  };
}
export { verifyingToken };
