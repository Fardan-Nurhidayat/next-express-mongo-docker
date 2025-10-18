import jwt from "jsonwebtoken";
export const authenticateToken = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) {
    res.status(203).json({
      message: "Kamu belum login",
    });
  }
};
