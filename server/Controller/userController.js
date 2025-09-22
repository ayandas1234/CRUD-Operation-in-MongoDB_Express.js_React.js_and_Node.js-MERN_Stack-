import UserModel from "../Models/userModel.js";

export const create = async (req, res, next) => {
    try {
        const newUser = new UserModel(req.body);
        const { email } = newUser;

        const userExist = await UserModel.findOne({ email });
        if (userExist) {
            return res.status(400)
                .json({ message: 'User is already exist.', success: false });
        }

        const savedData = await newUser.save();

        res.status(200)
            // .json(savedData);
            .json({message:"User Created Successfully", success: true});

    } catch (error) {
        res.status(500)
            .json({ ErrorMessage: error.message, success: false });
    }
}

export const getAllUsers = async (req, res, next) => {
    try {
        const userData = await UserModel.find();
        if (!userData || userData.length === 0) {
            res.status(404)
                .json({ message: "User Data Not Found !!!" });
        }
        res.status(200)
            .json(userData);

    } catch (error) {
        res.status(500)
            .json({ ErrorMessage: error.message, success: false });
    }
}

export const getUserById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const userExist = await UserModel.findById(id);
        if (!userExist) {
            res.status(404)
                .json({ message: "User Not Found !!!" });
        }
        res.status(200)
            .json(userExist);

    } catch (error) {
        res.status(500)
            .json({ ErrorMessage: error.message, success: false });
    }
}

export const update = async (req, res, next) => {
    try {
        const id = req.params.id;
        const userExist = await UserModel.findById(id);
        if (!userExist) {
            res.status(404)
                .json({ message: "User Not Found !!!" });
        }
        const updatedData = await UserModel.findByIdAndUpdate(id, req.body,{
            new:true
        })
        res.status(200)
            // .json(updatedData);
            .json({message: "User Update Successfully", success: true});

    } catch (error) {
        res.status(500)
            .json({ ErrorMessage: error.message, success: false });
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const id = req.params.id;
        const userExist = await UserModel.findById(id);
        if (!userExist) {
            res.status(404)
                .json({ message: "User Not Found !!!" });
        }
        await UserModel.findByIdAndDelete(id);
        res.status(200)
            .json({message: "User Deleted Successfully", success: true});

    } catch (error) {
        res.status(500)
            .json({ ErrorMessage: error.message, success: false });
    }
}