require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// connect DB
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/master", require("./routes/masterRoutes"));
// Keep existing party route if it still works or they can use the new one.
// Let's replace the old simple party route with the new master one.
app.use("/api/party", require("./routes/partyRoutes"));
app.use("/api/cylinder", require("./routes/cylinderRoutes"));
app.use("/api/transaction", require("./routes/transactionRoutes"));
app.use("/api/report", require("./routes/reportRoutes"));

// Serve Frontend in Production
const path = require("path");
const _dirname = path.resolve();

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(_dirname, "../client/dist")));
    app.get("*", (req, res) => {
        res.sendFile(path.resolve(_dirname, "../client", "dist", "index.html"));
    });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));