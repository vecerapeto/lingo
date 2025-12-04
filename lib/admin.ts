import { auth } from "@clerk/nextjs/server"

const adminIds = [
  "user_2dGb6YEarBAQHrNYoB5dMtISRWK",
  // "user_35Hzn1aOGGv1lagLwHGyzFyXJgo",
];

export const isAdmin = async () => {
  const session = await auth(); // čakáme na Promise
  const userId = session.userId;

  if (!userId) {
    return false;
  }

  return adminIds.indexOf(userId) !== -1;
};
