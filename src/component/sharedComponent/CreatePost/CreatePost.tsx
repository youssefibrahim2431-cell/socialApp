import {  useContext, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FiSend } from "react-icons/fi";
import { createPost } from "../../../services/createPost.services";
import { authContext } from "../../../context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";


export default function CreatePost() {

    const { userToken } = useContext(authContext);

    const [imgFile,setImgFile] = useState(null);

    const [imgSrc,setImg] = useState('');

    const { register, handleSubmit,reset:restForm } = useForm({
        defaultValues: {
            body: ''
        }
    })    
    const inputFile = useRef<HTMLInputElement | null>(null);

    function getImageFile(e:any){
        setImgFile(e.target.files[0]);
        setImg(URL.createObjectURL(e.target.files[0]));

    }

    async function createPostData(fd:any){
        if(userToken){
            return await createPost(userToken,fd)
        }
    }

    const query = useQueryClient();

    const { mutate,isPending } = useMutation({
        mutationFn: createPostData,
        onSuccess: (response) => {
            console.log(response);
            toast.success(response.message);
            query.invalidateQueries({queryKey:['posts']})
            query.invalidateQueries({queryKey:['profilePosts']})
            setImg('');
            setImgFile(null);
            restForm();
        },
        onError: (err) => {
            toast.error(err.message || 'Failed to create post');
        }
    });

    function sendData(data:any){
        console.log(data.body);
        console.log(imgFile);
        if(!data.body && !imgFile){
            return;
        } 
        const fd = new FormData();
        if(data.body) {
            fd.append('body', data.body);
        }
        if(imgFile) {
            fd.append('image', imgFile);
        }

        mutate(fd);


    }

  return (
    <form onSubmit={handleSubmit(sendData)} className="w-full">
<div className="editor mx-auto w-12/12 flex flex-col text-gray-800 border border-gray-300 bg-white mt-4 p-4 shadow-lg max-w-2xl">
  <textarea {...register('body')} className="description bg-gray-100 sec p-3 h-30 border border-gray-300 outline-none" spellCheck="false" placeholder="Describe everything about this post here" defaultValue={""} />
  {/* icons */}
  <div className="icons flex text-gray-500 m-2">
    <input onChange={getImageFile} type="file" ref={inputFile} hidden/>
    <svg onClick={()=>{inputFile.current?.click()}} className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
  </div>
  {/* buttons */}
  <div className="buttons flex">
    <div className="btn border border-gray-300 p-1 px-4 font-semibold cursor-pointer text-gray-500 ml-auto">Cancel</div>
    <div className="">
        <button disabled={isPending} className="flex disabled:bg-slate-500 items-center gap-x-1 btn border border-sky-700 p-1 px-4 font-semibold cursor-pointer  text-gray-200 ml-2 bg-sky-700">
        <FiSend /> Send
        </button>
        
        </div>
  </div>
  <div>
    {imgFile && <img src={imgSrc} className="w-[50%] rounded-md border border-slate-600" />}
  </div>
</div>

    </form>
  )
}
