import bcrypt from "bcryptjs";
import { prisma } from "../../config/prisma.js";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt.js";



export const signup = async (data: any) => {
 const { email, password, firstName, lastName }  = data;
 
 const existingUser = await prisma.user.findUnique({ where: { email }});

 if(existingUser){
    throw new Error("User already exists");
 }

 const hashedPassword = await bcrypt.hash(password, 10);
 
 const user = await prisma.user.create({
    data: {
        email,
        password: hashedPassword,
        firstName,
        lastName
    }
 });

 const payload = { id: user.id, role: user.role };

 const accessToken = generateAccessToken(payload);
 const refreshToken = generateRefreshToken(payload);

 await prisma.user.update({
    where: { id: user.id},
    data: { refreshToken }
 });

 return { user, accessToken, refreshToken };
}

export const login = async (data: any) => {
    const { email, password } = data;

    const user = await prisma.user.findUnique({ where: { email } });
    if(!user) throw new Error("Invalid Credentials");

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) throw new Error("Invalid Credentials");

    const payload = { id: user.id, role: user.role };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken }
    });

    return { user, accessToken, refreshToken };
};

export const logout = async (userId: string) => {
    await prisma.user.update({
        where: { id: userId },
        data: { refreshToken: null}
    });
};