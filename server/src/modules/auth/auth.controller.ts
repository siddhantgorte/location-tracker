import { NextFunction, Request, Response } from "express";

import ApiResponse from "../../common/utils/api-response.js";

import { getCurrentUserService } from "./auth.service.js";

export const getCurrentUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const user = await getCurrentUserService(req);

    ApiResponse.ok(
      res,
      "Current user fetched successfully.",
      user
    );
  } catch (error) {
    next(error);
  }
};