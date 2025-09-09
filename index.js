import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const db = new db.client({
  user : "postgres",
  host :"localhost",
  database : "permalist",
  password : "709240",
  port : 5432
})

db.connect();

let items = [
  { id: 1, title: "Buy milk" },
  { id: 2, title: "Finish homework" },
];

app.get("/", async(req, res) => {
 try{
  const result = await db.query("select * from items order by id ASC");
  items = result.rows;
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
 }catch(err){
  console.log(err);
 }
});

app.post("/add", async(req, res) => {
  const item = req.body.newItem;
  try{
    await db.query("insert into items (title) values ($1)",[item]);
    res.redirect("/");
  }catch(err){
    console.log(err);
  }
   
});

app.post("/edit", async(req, res) => {
  const item = req.body.updatedTitle;
  const id = req.body.updatedId;

  try{
    await db.query("update items set title =($1) where id = $2",[item,id]);
    res.redirect("/");
  }catch(err){
    console.log(err);
  }
});

app.post("/delete", async(req, res) => {
  const id = req.body.deleteId;
  try{
    await db.query("delete from items where id =$1",[id]);
    res.redirect("/");
  }catch(err){
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
