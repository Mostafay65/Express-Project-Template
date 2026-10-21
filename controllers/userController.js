import User from "../models/userModel.js";
import roles from "../helpers/roles.js";
import { deleteOne, getAll, getOne, updateOne } from "./handlerFactory.js";

export const getAllUsers = getAll(User);
export const getUser = getOne(User, null);
export const updateUser = updateOne(User);
export const deleteUser = deleteOne(User);
