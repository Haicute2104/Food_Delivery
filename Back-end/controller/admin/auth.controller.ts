import { Request, Response } from "express";
import Account from "../../models/account.model";
import md5 from "md5"
import * as genarate from "../../helpers/generate";
import Role from "../../models/role.model";

export const login = async (req: Request, res: Response) => {
  try {
    const email: string = req.body.email;
    const password: string = req.body.password;

    const user = await Account.findOne({
      email: email,
      deleted: false
    });

    if (!user) {
      return res.json({
        code: 400,
        message: "Email không tồn tại"
      })
    }

    if (md5(password) != user.password) {
      return res.json({
        code: 400,
        message: "Sai mật khẩu"
      })
    }

    const newToken = genarate.generateToken(30);
    user.token = newToken;
    await user.save();

    res.json({
      code: 200,
      message: "Đăng nhập thành công",
      token: newToken
    })

  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

export const logout = async (req: Request, res: Response) => {
  req["user"].token = "";
  const account = new Account(req["user"]);
  await account.save();
  return res.json({
    code: 200,
    message: "Đăng xuất thành công"
  })
}

