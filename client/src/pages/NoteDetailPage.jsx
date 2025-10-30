import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Link } from "react-router"
import Swal from 'sweetalert2';
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

import api from "../lib/axios"
import RateLimitedUI from "../components/RateLimitedUI"
import toast from "../lib/customToast"

const NoteDetailPage = () => {
  
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isRateLimited, setRateLimited] = useState(false)

  const navigate = useNavigate();
  const { id } = useParams();
  
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data)
      } catch (error) {
        if(error.response?.status === 429) {
          setRateLimited(true);
        } else {
          toast.error("Note not found");
        }
      } finally {
        setLoading(false);
      }
    }
    
    if (id) {
      fetchNote();
    }
  }, [id])

  const handleDelete = async (e, noteId) => {
    e.preventDefault();
    
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/notes/${noteId}`)
        toast.success("Note deleted successfully!")
        navigate('/')
      } catch (error) {
        toast.error("Could not delete the note")
      }
    }
  }

  const handleSave = async () => {
    if(!note.title?.trim() || !note.content?.trim()){
      toast.error("All Fields Required");
      return;
    }

    setSaving(true);
    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note Updated Successfully");
      navigate("/")
    } catch (error) {
      if(error.response?.status === 429) {
        toast.error("You are in cooldown, try again later", {duration: 5000})
      } else {
        toast.error("Error Saving Note");
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      {isRateLimited && <RateLimitedUI/>}

      <div className="container mx-auto px-4 py-8">

        {note && !isRateLimited && !loading &&
        <div className="max-w-2xl mx-auto">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Notes
            </Link>
            <button onClick={(e) => handleDelete(e, note._id)} className="btn btn-error btn-outline">
              <Trash2Icon className="h-5 w-5" />
              Delete Note
            </button>
          </div>

          {/* Note Card */}
          <div className="card bg-base-100">
            <div className="card-body">
              {/* Title */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title || ''}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>

              {/* Content */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.content || ''}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>

              {/* Save Button */}
              <div className="card-actions justify-end">
                <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                  {saving ? (
                    <>
                      <LoaderIcon className="h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>}

        {/* Show message if note not found and not loading */}
        {!note && !loading && !isRateLimited && navigate("/")}
      </div>
    </div>
  )
}

export default NoteDetailPage