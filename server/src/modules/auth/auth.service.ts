import { Request } from "express";
import { clerkClient, getAuth } from "@clerk/express";

import ApiError from "../../common/utils/api-error.js";
import { findOrCreateUser } from "../user/user.service.js";

export const getCurrentUserService = async (req: Request) => {
    const { userId } = getAuth(req);

    if (!userId) {
        throw ApiError.unauthorized("User is not authenticated.");
    }

    const clerkUser = await clerkClient.users.getUser(userId);

    const email = clerkUser.emailAddresses[0]?.emailAddress;

    if (!email) {
        throw ApiError.badRequest("Email address not found.");
    }

    const user = await findOrCreateUser({
        clerkId: clerkUser.id,
        email,
        fullName:
            `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
        imageUrl: clerkUser.imageUrl,
    });

    return user;
};