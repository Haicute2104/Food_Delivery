import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import Account from "../models/account.model";

export const requiredAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (req.headers.authorization) {
    const token: string = req.headers.authorization.split(" ")[1];

    const user = await User.findOne({
      token: token,
      deleted: false
    }).select("-password")

    if (!user) {
      res.json({
        code: 400,
        message: "Token không hợp lệ"
      });
      return;
    }
    // console.log(token);
    req["user"] = user;
    next();
  }
  else {
    res.json({
      code: 400,
      message: "Vui lòng gửi kèm token"
    })
  }
}
export const requiredAdminAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (req.headers.authorization) {
    const token: string = req.headers.authorization.split(" ")[1];

    const user = await Account.findOne({
      token: token,
      deleted: false
    }).select("-password")

    if (!user) {
      res.json({
        code: 400,
        message: "Token không hợp lệ"
      });
      return;
    }
    // console.log(token);
    req["user"] = user;
    next();
  }
  else {
    res.json({
      code: 400,
      message: "Vui lòng gửi kèm token"
    })
  }
}
