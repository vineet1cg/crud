const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
const users = [
  { attendence: 80, uid: 108234, total_subject: 14, bonus: 20, name: "Dax" },
  { attendence: 86, uid: 108235, total_subject: 13, bonus: 2, name: "Anand" },
  { attendence: 88, uid: 108236, total_subject: 17, bonus: 0, name: "Harshit" },
  { attendence: 90, uid: 108713, total_subject: 14, bonus: 11, name: "Rishab" },
  { attendence: 94, uid: 108238, total_subject: 19, bonus: 20, name: "Jivan" },
];

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.get("/users/:uid", (req, res) => {
  const uid = Number(req.params.uid);
  const user = users.find((user) => Number(user.uid) === uid);
  if (user) {
    res.send(user);
  } else {
    res.status(404).send("User not found");
  }
});

app.use(express.json());

app.post("/users", (req, res) => {
  const user = req.body;
  if (user) {
    users.push(user);
    res.send("User added");
  } else {
    res.status(400).send("Invalid request");
  }
});

app.put("/users/:uid", (req, res) => {
  const uid = Number(req.params.uid);
  const index = users.findIndex((u) => Number(u.uid) === uid);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    attendence: req.body.attendence,
    uid: uid,
    total_subject: req.body.total_subject,
    bonus: req.body.bonus,
    name: req.body.name,
  };

  return res.status(200).json({
    message: "User replaced",
    user: users[index],
  });
});

app.delete("/users/:uid", (req, res) => {
  const uid = Number(req.params.uid);
  const index = users.findIndex((u) => Number(u.uid) === uid);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);
  return res.status(200).json({ message: "User deleted" });
});

app.patch("/users/:uid", (req, res) => {
  const uid = Number(req.params.uid);
  const user = users.find((u) => Number(u.uid) === uid);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.attendence) user.attendence = req.body.attendence;
  if (req.body.total_subject) user.total_subject = req.body.total_subject;
  if (req.body.bonus) user.bonus = req.body.bonus;
  if (req.body.name) user.name = req.body.name;

  return res.status(200).json({
    message: "User updated",
    user,
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
