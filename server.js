const express =require("express");
const app= express();
const fs= require("fs"); //fot the filesystem i will be using to copy thehtnk file and disply the result in the accessresults file
const PORT =3000; //you have to test this webside on localhost port 3000

app.use(express.json());
app.use(express.static(__dirname));// to attach my css file with the localhost output
app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    fs.readFile("protectaccess.html","utf8",(error,result)=>{
        if(error){
            res.send("failed to load the protectaccess html");
        }else{
            res.send(result);
        }
    })
})

app.post("/protectaccess", (req, res) => {
    const name = req.body.name;
    const pw = req.body.pw;
    const IDnumber = req.body.IDnumber;

    const valid_name = name && name.trim() !== "" && !/^\d+$/.test(name); //code to check it doesn't have only number and it is not empty
    const valid_pasw = typeof pw === "string" && /^(?=.*[A-Za-z])(?=.*\d).{10,}$/.test(pw); // to check it is  at least 10 characters long
    const valid_id = typeof IDnumber === "string" &&
        (/^\d{12}$|^\d{3}-\d{3}-\d{3}-\d{3}$/.test(IDnumber)) &&
        !IDnumber.includes(".");

    const cleanID = typeof IDnumber === "string" ? IDnumber.replace(/[-.]/g, "") : ""; // to allow dashes within the inputs, but g helps remove for output globally
    const hiddenPassword = typeof pw === "string" ? "*".repeat(pw.length) : ""; // this is to mask the password

    let output = "";
    let txtContent = "";
//this is code for valid output with green color and also invalid input with red font color
    if (valid_name && valid_pasw && valid_id) {
        output = `
            <h1 style="color: green;">Successful</h1> 
            <p>${name}, ${hiddenPassword}, ${cleanID}</p>
        `;
        txtContent = `Successful\n${name}, ${hiddenPassword}, ${cleanID}`;
    } else {
        output = `
            <h1 style="color: red;">Access Denied Invalid Data</h1>
            <p>${name || ""}, ${hiddenPassword || ""}, ${cleanID || ""}</p>
        `;
        txtContent = `Access Denied Invalid Data\n${name || ""}, ${hiddenPassword || ""}, ${cleanID || ""}`;
    }

    // this will rite to accessresults file
    fs.writeFile("accessresults.txt", txtContent, (err) => {
        if (err) console.log("Error writing file:", err);
    });

    // this send the  output to browser
    res.send(output);
});


app.listen(PORT,()=>{
    console.log("PORT HAS BEING ACCESSED");
});