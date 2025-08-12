import { Request, Response } from "express"
import md5 from "md5";
import * as genarate from "../../helpers/generate";
import ForgotPassword from "../../models/forgotPassword.model";
import sendMail from "../../helpers/sendMail";
import User from "../../models/user.model";

export const register = async (req: Request, res: Response) => {
  try {
    const fullName: string = req.body.fullName;
    const email: string = req.body.email;
    const password: string = req.body.password;

    const exitsEmail = await User.findOne({
      email: email,
      deleted: false,
    })

    if (exitsEmail) {
      return res.json({
        code: 400,
        message: "Email đã tồn tại"
      })
    }
    else {
      const user = new User({
        email: email,
        password: md5(password),
        fullName: fullName,
      });

      await user.save();
      return res.json({
        code: 200,
        message: "Tạo tài khoản thành công",
      })
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const email: string = req.body.email;
    const password: string = req.body.password;

    const user = await User.findOne({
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
      token: newToken,
      user: user
    })

  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

export const logout = async (req: Request, res: Response) => {
  try {
    const user = req["user"];
    await User.updateOne(
      {
        _id: user._id
      },
      {
        token: ""
      }
    )

    return res.json({
      code: 200,
      message: "Đăng xuất thành công"
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const email: string = req.body.email;

    if (email) {
      const exitsEmail = await User.findOne({
        email: email,
        deleted: false
      });

      if (!exitsEmail) {
        return res.json({
          code: 400,
          message: "Không tồn tại tài khoản này."
        })
      }

      const otp = genarate.generateRadomNumber(8);

      const objectForgotPassword = {
        email: email,
        otp: otp,
        expireAt: Date.now()
      };

      const forgotPassword = new ForgotPassword(objectForgotPassword);
      await forgotPassword.save();

      const dataMail = {
        email: email,
        subject: "OTP xác nhận mật khẩu",
        html: `Mã OTP để lấy lại mật khẩu <b>${otp}</b>
            <p>Thời hạn 3p không chia sẻ cho ai nhaaa</p>
      `
      };

      sendMail(dataMail);
      return res.json({
        code: 200,
        message: "OTP xác nhận đã được gửi vào mail"
      })

    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại"
    })
  }
}

export const otpPassword = async (req: Request, res: Response) => {
  try {
    const otp: string = req.body.otp;
    const email: string = req.body.email;

    const result = await ForgotPassword.findOne({
      email: email,
      otp: otp
    });

    if (!result) {
      return res.json({
        code: 400,
        message: "OTP không chính xác."
      });
    }

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.json({
        code: 400,
        message: "Không tìm thấy người dùng"
      });
    }

    // ✅ Tạo token mới và lưu vào user
    const newToken = genarate.generateToken(30);
    user.token = newToken;
    await user.save();

    return res.json({
      code: 200,
      message: "Xác minh OTP thành công.",
      token: newToken,       // ✅ Trả về token mới
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        address: user.address,
      }
    });
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận. Vui lòng thử lại"
    });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const password: string = req.body.password;

    const tokenUser: string = req["user"].token;

    const user = await User.findOne({
      token: tokenUser
    });

    if (!user) {
      return res.status(400).json({
        code: 400,
        message: "Người dùng không tồn tại hoặc token không hợp lệ"
      });
    }

    if (md5(password) === user.password) {
      return res.json({
        code: 400,
        message: "Vui lòng nhập lại mật khẩu mới khác mật khẩu cũ"
      })
    }

    await User.updateOne(
      {
        token: tokenUser
      },
      {
        password: md5(password)
      }
    )
    return res.json({
      code: 200,
      message: "Đổi mật khẩu thành công"
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại"
    })
  }
}

export const detail = async (req: Request, res: Response) => {
  try {
    const user = req["user"];
    return res.json({
      code: 200,
      message: "Thành công",
      user: user
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại"
    })
  }

}