import express from 'express';
import { Request , Response } from 'express';
import { pool } from '../src/db';

export const login = async (req : Request,res : Response) : Promise<void> =>{
    const {email , password} = req.body;
    console.log(email , password);
    try{
        const query = `SELECT * FROM users WHERE email = $1 and password = $2`;
        const data = await pool.query(query , [email , password]);
        if(data.rowCount){
            res.send(data.rows);
        }else{
            res.send('wrong email or password');
        }
    }catch(err : unknown){
        if (err instanceof Error) {
            res.json({ error: "An error occurred: " + err.message });
        } else {
            res.json({ error: "An unknown error occurred" });
        }
    }
}

export const register = async (req : Request,res : Response) : Promise<void> =>{
    const {email , password} = req.body;
    try{
        const userExist = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email] 
        );
        if(userExist.rowCount){
            res.send('Email exist');
        }else{
            const query = `INSERT INTO users (email , password) VALUES ($1 , $2) RETURNING id , email`;
            const result = await pool.query(query , [email , password]);
            res.send(result);
        }
    }catch(err : unknown){
        if (err instanceof Error) {
            res.json({ error: "An error occurred: " + err.message });
        } else {
            res.json({ error: "An unknown error occurred" });
        }
    }
}