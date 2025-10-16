require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
// const { connect } = require("http2");
// const { connected } = require("process");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes"); 


const app = express();


//middleware to handle cors
app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET","POST","PUT","DELETE"],
        allowedHeaders: ["Content-Type","Authorization",],
        credentials: true,
    })
);


app.options("*", cors());

app.use(express.json());

connectDB();

// app.get("/", (req, res) => {
//   res.send("Server is running fine");
// });

app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/income",incomeRoutes);
app.use("/api/v1/expense",expenseRoutes);
app.use("/api/v1/dashboard",dashboardRoutes);


//serve uploads folder
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`server running at port ${PORT}`));