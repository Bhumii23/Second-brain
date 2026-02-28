import mongoose,{model,Schema} from"mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/brain");

const UserSchema= new Schema({
    username: {type:String,unique:true},
    password:String
})

export const UserModel= model("user",UserSchema);  //this is to create in mongodb (model is used for methods like findOne find create etc)


const contentSchema=new Schema({
    title:String,
    link:String,
    type:String,
    tags:[{type:mongoose.Types.ObjectId,ref:'Tag'}],
   
    userId:{type:mongoose.Types.ObjectId,ref:'user',required:true}
})


const LinkSchema=new Schema({
    hash:String,
    userId:{type:mongoose.Types.ObjectId,ref:'user',required:true,unique:true}
})



export const ContentModel=model("Content",contentSchema)
export const LinkModel=model("link",LinkSchema);