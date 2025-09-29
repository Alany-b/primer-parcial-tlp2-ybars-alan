import { UserModel } from "../models/mongoose/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


export const register = async (req, res) => {
  try {
    // TODO: crear usuario con password hasheada y profile embebido
    //HASH
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserModel({ username, email, password: hashedPassword, role, profile:
       { employee_number, first_name, last_name, phone, }, });
await newUser.save();

    return res.status(201).json({ msg: "Usuario registrado correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const login = async (req, res) => {
  try {
    // TODO: buscar user, validar password, firmar JWT y setear cookie httpOnly
    const { email, password } = req.body; 
    const user = await UserModel.findOne({ email }); if (!user) 
      { return res.status(400).json({ msg: "Credenciales inválidas" }); }
     const validPassword = await bcrypt.compare(password, user.password); 
     if (!validPassword) 
      { return res.status(400).json({ msg: "Credenciales inválidas" }); } 
//TOKEN

   const token = jwt.sign( { id: user._id, role: user.role },
    process.env.JWT_SECRET,  { expiresIn: "1d" } );

    // Guardar token en cookie segura 
res.cookie("token", token, { 
  httpOnly: true,  
    maxAge: 1000 * 60 * 60,
    secure: user._id
 });
    
    return res.status(200).json({ msg: "Usuario logueado correctamente", data:secure });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }

  
};

export const getProfile = async (req, res) => {
  try {
    // TODO: devolver profile del user logueado actualmente
    return res.status(200).json({ data: profile });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const logout = async (_req, res) => {
  res.clearCookie("token");
  return res.status(204).json({ msg: "Sesión cerrada correctamente" });
};
