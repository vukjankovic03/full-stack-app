import { getOrCreateUser } from "./auth.service.js";

export const me = async (req, res) => {
  const user = await getOrCreateUser(req.user);
  res.json(user);
};
