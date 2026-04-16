import prisma from "../../config/database.js";

export const getOrCreateUser = async (firebaseUser) => {
  let user = await prisma.user.findUnique({
    where: { firebaseId: firebaseUser.uid },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        firebaseId: firebaseUser.uid,
        email: firebaseUser.email,
      },
    });
  }

  return user;
};