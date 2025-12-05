import {Router} from "express"
import {nuevoContacto,mostrarContactos,editarContacto,buscarContactoPorNombre} from "../bd/contactosBD.js"

const router=Router()

var artistas=["van gog","bethoven","morzat","da vinci","vivaldi"]

router.get("/",(req,res)=>{
	res.render("home",{artistas})
})

router.get("/info/:c/:texto",async(req,res)=>{
	var c=req.params.c
	var texto=req.params.texto
	console.log(c)
	res.render("info",{c,texto})
})

router.get("/contacto",(req,res)=>{
	res.render("contacto") 
})

router.post("/contacto",async (req,res)=>{
	var nombre=req.body.nombre
	var edad=req.body.edad 
	console.log("Nombre: "+nombre+" edad: "+edad)
	const respuestaMongo=await nuevoContacto(req.body)
	console.log(respuestaMongo)
	res.render("recibirDatos",{nombre,edad})
})
router.get("/mostrarContactos",async(req,res)=>{
	const contactosBD=await mostrarContactos()
	res.render("mostrarContactos",{contactosBD})
})

router.get("/editarContacto/:id",async(req,res)=>{
	const id=req.params.id
	const contactoBD=await buscarContactoPorID(id)
	res.render("editarContacto",{contactoBD})
})

router.post("/editarContacto",async(req,res)=>{
	const respuestaMongo=await editarContacto(req.body)
	res.redirect("/mostrarContactos")
})


router.post("/borrar/:id",async(req,res)=>{
	const id=req.params.id
	const respuestaMongo=await borrarContacto(id)
	res.redirect("mostrarContactos")
})

router.POST("/buscarContactos",async(req,res)=>{
	const nombre=req.body.nombre
	const contactosBD=await buscarContactos(nombre)
	res.render("mostrarContactos",{contactosBD})
})



export default router
