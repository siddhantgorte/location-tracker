import User from "./user.model.js";
import { FindOrCreateUserParams } from "./user.types.js";

export const findOrCreateUser = async ({
  clerkId,
  email,
  fullName,
  imageUrl,
}: FindOrCreateUserParams) => {
  let user = await User.findOne({ clerkId });

  if (user) return user;

  user = await User.create({
    clerkId,
    email,
    fullName,
    imageUrl,
  });

  return user;
};

