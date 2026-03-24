import { login, logout, signup } from "./auth.service.js";


export const signupController = async (req: any, res: any) => {
    try{
        const { user, accessToken, refreshToken } = await signup(req.body);

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.status(201).json({
            success: true,
            user
        });
    } catch(error: any){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

export const loginController = async (req: any, res: any) => {
    try{
        const { user, accessToken, refreshToken } = await login(req.body);

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.status(200).json({
            success: true,
            user
        });
    } catch(error: any){
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

export const logoutController = async (req: any, res: any) => {
    try{
        const userId = req.user.id;

        await logout(userId);

        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");

        res.json({
            success: true,
            message: "Logged out successfully"
        })
    } catch(error: any) {
        res.status(500).json({
            succes: false,
            message: error.message
        });
    }
};


