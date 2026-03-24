import jwt from "jsonwebtoken";

export const protect = (req: any, res: any, next: any) => {
    try{
        const token = req.cookies.accessToken;

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!);

        req.user = decoded;

        next();
    } catch(error){
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });
    }
}