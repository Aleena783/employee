const express=require('express')//Require express
const router=express.Router();//require route instance
const path=require("path")
router.use(express.json());
router.use(express.urlencoded({extended:true}));
var data=[
    {"EmployeeName":"Anju","EmployeeDesignation":"software developer","EmployeeLocation":"Tvm","salary":40000},
    {"EmployeeName":"Nivya","EmployeeDesignation":"software tester","EmployeeLocation":"Kochi","salary":30000},
    {"EmployeeName":"sandra","EmployeeDesignation":"senior developer","EmployeeLocation":"Thrissur","salary":50000}
    

]

function employeeroutes(nav){
router.get('/',(req,res)=>{
    res.render("home",{
        title:'ejs',
        data,
        nav

    })
})

router.get('/form',(req,res)=>{
    res.render("employee",{
        title:'form',
        nav
    })
})

router.post("/add",(req,res)=>{
    console.log("")
    data.push(req.body);
    res.redirect('/basic');

})

router.get('/edit/:id',(req,res)=>{
    const id=req.params.id;
    res.render('edit',
        {title :"Edit employee", 
        employee:data[id],id,nav})
})
 router.put('/update/:id',(req,res)=>{
    const id=req.params.id;
    data[id]=req.body;
    res.redirect('/basic');
 })

 router.delete('/delete/:id',(req,res)=>{
    const id=req.params.id;
    data.splice(id,1)
    res.redirect('/basic');
 })


return router
}

module.exports=employeeroutes
