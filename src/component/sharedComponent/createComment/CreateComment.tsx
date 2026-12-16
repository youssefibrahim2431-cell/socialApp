import { Button, Input } from "@heroui/react";
import { useContext, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FaRegImages } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { createComment } from "../../../services/createComment.srrvices";
import { authContext } from "../../../context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function CreateComment({postId}:{postId:string}) {

    const { userToken } = useContext(authContext);

    const [imgFile, setImgFile] = useState<File | null>(null);
    const { register, handleSubmit,reset:restForm } = useForm({
        defaultValues: {
            content: ''
        }
    })

    const inputFile = useRef<HTMLInputElement | null>(null);

    function getFileImage(e:any){
        setImgFile(e.target.files[0]);
    }
    async function createCommentPost(fd:any){
        if(userToken){
            return await createComment(userToken,postId,fd)
        }
    }

    const query = useQueryClient();
    const { mutate,isPending } = useMutation({
        mutationFn:createCommentPost,
        onSuccess:(response)=>{
            toast.success(response.message)
            query.invalidateQueries({queryKey:['posts']})
            query.invalidateQueries({queryKey:['allComments']})
            query.invalidateQueries({queryKey:['profilePosts']})
            setImgFile(null);
            restForm()
        },
        onError:(err)=>{
            console.log(err);
            toast.error(err.message || 'Failed to create comment')
        }
    })

    function onSubmit(data: any) {
        console.log(data.content);
        console.log(imgFile);
        if(!data.content && !imgFile){
            alert('Please enter a comment or select an image.');
            return;
        }
        const fd = new FormData();
        if(data.content) {
            fd.append('content', data.content);
        }
        if (imgFile) {
            fd.append('image', imgFile);
        }
        mutate(fd);
    }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div className="flex gap-x-2 items-center">
            <Input {...register("content")} type="text" placeholder="Enter your comment..." className="bg-slate-200 w-[84%]" />
            <input onChange={getFileImage} ref={inputFile} type="file" hidden/>
            <FaRegImages onClick={()=>{console.log(inputFile.current?.click())}} size={25} className="text-sky-700 w-[8%]"/>
                <Button isDisabled={isPending} type="submit" className="bg-sky-700 text-slate-100 w-[8%]">
                    <FiSend className=""/>
                </Button>
        </div>
    </form>
  )
}
