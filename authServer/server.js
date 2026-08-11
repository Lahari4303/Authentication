import express from "express";
import cors from "cors";
import crypto from "crypto";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const port = 3000;

const app = express();
app.use(express.json());
// app.use(cors())

app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const users = [
  {
    email: "lahari@gmail.com",
    hashedPw: await bcrypt.hash("lahari24", 5),
    profile: [
      "Learning JavaScript",
      "Started building my first React project",
      "Exploring Node.js",
    ],
  },
  {
    email: "sneha@gmail.com",
    hashedPw: await bcrypt.hash("sneha123", 5),
    profile: [
      "Learning JavaScript",
      "Started building my first React project",
      "Exploring Node.js",
    ],
  },
];

app.get("/", (req, res) => {
  res.send("Backend for auth application");
});

app.get("/users", (req, res) => {
  res.json({ users });
});

// app.post("/jwtlogin" ,async(req,res) =>{
//     const {email,password} = req.body
//     const foundUser = users.find((user)=> email==user.email)
//     // console.log(foundUser)

//     if(foundUser){
//         const passwordMatch = await bcrypt.compare(password,foundUser.hashedPw)
//         if(passwordMatch){
//             const jwt_token = jwt.sign({user_email: foundUser.email},"secret",{expiresIn: "1h"})
//             return res.json({"token" : jwt_token})
//         }
//     }
// })

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const foundUser = users.find((user) => email == user.email);
  console.log(foundUser);
  if (foundUser) {
    const passwordMatch = await bcrypt.compare(password, foundUser.hashedPw);
    if (passwordMatch) {
      const jwt_token = jwt.sign({ user_email: foundUser.email }, "secret", {
        expiresIn: "1h",
      });
      // return res.json({"token" : jwt_token})
      res.cookie("token", jwt_token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000,
      });

      return res.json({ msg: "Login successful" });
    }
  }
});

app.get("/profile", (req, res) => {
  //   const token = req.headers.authorization;
  const { token } = req.cookies;
  const valid = jwt.verify(token, "secret");
  //   console.log("line 50", valid);
  const targetUser = users.find((user) => user.email == valid.user_email);
  //   res.json({userData:targetUser});
  res.json(targetUser);
});

app.get("/dashboard", (req, res) => {
  const { token } = req.cookies;
  const valid = jwt.verify(token, "secret");
  const targetUser = users.find((user) => valid.user_email === user.email);
  console.log(targetUser.email);
  return res.json(targetUser.email);
});

app.post("/logout", (req, res) => {
  console.log("Logout is clicked")
  try{
    res.clearCookie("token")
  return res.json({
      message : "Logout successfull"
  })
  }
  catch{
    return res.json({
      message : "Logout failed"
  })
  }
  
  
});

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const hashedPw = await bcrypt.hash(password, 10);
  console.log(hashedPw);
  users.push({ email, hashedPw });
});

app.listen(port, (req, res) => {
  console.log("Server is running on port:", port);
});
