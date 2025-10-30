import Note from "../Models/note.js"

export async function getNotes(req,res){
    try {
        const notes = await Note.find().sort({createdAt:1});
        res.status(200).json(notes);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal Server error"})
    }
}

export async function getNoteByID(req, res){
    try {
        const note = await Note.findById(req.params.id);

        if(!note) return res.status(404).json({message:"Note not found"})

        res.status(200).json(note);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal Server error"})
    }
}

export async function postNotes(req,res){
    try {
        const {title, content} = req.body;
        const note = new Note({title, content});

        const saveRes = await note.save();
        res.status(200).json(saveRes);

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Post Notes Error"})
    }
}

export async function putNotes(req,res){
    try {
        const {title, content} = req.body;

        const updtNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, {new: true});

        if(!updtNote) return res.status(404).json({message:"Note not found"})

        res.status(200).json({message:"Note update success"});

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Update Notes Error"})
    }
}

export async function deleteNotes(req,res){
    try {

        const delNote = await Note.findByIdAndDelete(req.params.id);

        if(!delNote) return res.status(404).json({message:"Note not found"})

        res.status(200).json({message:"Note delete success"});

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Delete Notes Error"})
    }
}

