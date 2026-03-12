import express from "express";
// Before these Implementation We need to Go to the package and chnage it to the Module

const app = express();

app.get("/", (req, res) => {
  res.send("Activated");
});

// Creating A rOUTE

// DiffferntvCalls Can Be Made here 

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Programmer's Diet",
      content:
        "Why do programmers prefer dark mode? Because light attracts bugs.",
    },
    {
      id: 2,
      title: "Array Problem",
      content:
        "Why did the array break up with the list? Because it couldn't handle the extra elements.",
    },
    {
      id: 3,
      title: "Debugging Life",
      content:
        "Debugging: Being the detective in a crime movie where you are also the murderer.",
    },
    {
      id: 4,
      title: "JavaScript Joke",
      content:
        "Why did the JavaScript developer go broke? Because he kept using 'var' when he should have used 'let'.",
    },
    {
      id: 5,
      title: "Computer Sleep",
      content:
        "Why did the computer go to sleep? Because it had too many tabs open.",
    },
  ];
  res.send(jokes)
});

// Here since Port is A Very Sensitive Thing so it will be kept in the env File If nOT IT WILL TAKEN IN hARDED wAY
const Port = process.env.Port || 5000;

app.listen(Port, () => {
  console.log("YES Server Acticated ");
});
