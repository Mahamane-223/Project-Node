import { use } from 'react';
import prisma from '../models/prisma.js';
import { comparePassword } from '../utils/passwords.js';
import { generateToken } from '../utils/token.js';
import { hashPassword } from '../utils/passwords.js';

const login = async ({email,password}) => {
    //find if user exist
    const user = await prisma.user.findUnique({
        where : { email }
    });
    if (!user) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }
    
    //compare password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }
    //generate token
    
    const token = await generateToken(user.id);
    
    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token
    };
};

export { login };

const register = async ({name,email,password}) => {
    //check if user exist
    const existingUser = await prisma.user.findUnique({
        where : { email }
    });
    if (existingUser) {
        const error = new Error("User already exists");
        error.status = 400;
        throw error;
    }
    //create user
    const user = await prisma.user.create({
        data : {
            name,
            email,
            password: await hashPassword(password)
        }
    });
    //generate token
    const token = await generateToken(user.id); 
    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        token
    };
};

export { register };

const myProfile = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });
    if (!user) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }
    return user;
};

export { myProfile };