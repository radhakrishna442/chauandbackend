import { asyncHandler } from "../utils/asyncHandler.js";
import bcrypt from "bcrypt";
const passwordDefault =
  "$2b$10$DjTjM0j46ItAszV69DPzTOLJhrdZENqwPA4LfTwxpBKYtoAktYXGq";
const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  (async () => {
    const hashedPassword = await bcrypt.hash(password, 10);
  })();
  const isPassCorrect = await bcrypt.compare(password, passwordDefault);
  if (isPassCorrect) {
    res.send("You can login");
  } else {
    res.send("login denied , incorrect pass");
  }
});
export { registerUser };
