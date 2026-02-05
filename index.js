const express =require("express");
const fs =require("fs");
const app =express();
const Path =require("path");
const port=3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static(Path.join(__dirname, "public")));

app.get("/",(req,res)=>{
    fs.readdir("tasks",(err,files)=>{
        if(err){
            console.log(err);
            return;
        }
        res.render("index", { tasks: files });

    })
})
app.post("/create",(req,res)=>{
    fs.writeFile("tasks/"+req.body.title.split(" ").join("_")+".txt",req.body.content,(err)=>{
        if(err){
            console.log(err);
            return;
        }
    });
    res.redirect("/");
})
app.get("/task/:taskname",(req,res)=>{
    fs.readFile("tasks/"+req.params.taskname,"utf-8",(err,data)=>{
        if(err){
            console.log(err);
            return;
        }

        res.render("taskviews", { content: data, title: req.params.taskname.split("_").join(" ").split(".txt")[0], taskname: req.params.taskname });
    })

})

app.get("/edit/:taskname",(req,res)=>{
    fs.readFile("tasks/"+req.params.taskname,"utf-8",(err,data)=>{
        if(err){
            console.log(err);
            return;
        }
        res.render("taskedit", { content: data, title: req.params.taskname.split("_").join(" "), taskname: req.params.taskname });
    })
})

app.post("/edit/:taskname",(req,res)=>{
    const oldFile = "tasks/"+req.params.taskname;
    const newFileName = req.body.title.split(" ").join("_");
    const newFile = "tasks/"+newFileName;
    fs.unlink(oldFile,(err)=>{
        if(err){
            console.log(err);
            return;
        }
        fs.writeFile(newFile,req.body.content,(err)=>{
            if(err){
                console.log(err);
                return;
            }
            res.redirect("/");
        });
    });
}
)
   
app.get("/delete/:taskname",(req,res)=>{
    fs.unlink("tasks/"+req.params.taskname,(err)=>{
        if(err){
            console.log(err);
            return;
        }

        res.redirect("/");
    })
})



app.listen(port,()=>{
    console.log("Server is running on port 3001");
})
