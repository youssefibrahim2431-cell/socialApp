import {Button, Dropdown, Label} from "@heroui/react";
import { BsThreeDots } from "react-icons/bs";
import { MdDeleteSweep } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { deletePost } from "../../../services/deletePost.services";
import {  useContext } from "react";
import { authContext } from "../../../context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";


export default function DropDownList({ postId}: { postId: string }) {

    const {userToken} = useContext(authContext)

    async function dletePost(){
        if(userToken){
            const response = await deletePost(userToken, postId)
            return response;
        }
    }

    const query = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: dletePost,
        onSuccess: (res) => {
            toast.success(res.data.message)
            query.invalidateQueries({queryKey:['posts']}),
            query.invalidateQueries({queryKey:['profilePosts']})
        },
        onError:()=>{

        }
})

  return (
    <>

        <Dropdown>
      <Button aria-label="Menu" variant="secondary">
        <BsThreeDots />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
          <Dropdown.Item id="edit-post" textValue="Edit post">
            <Label>Edit Post</Label>
            <FaEdit className="text-sky-700"/>
          </Dropdown.Item>
          <Dropdown.Item onClick={()=>{mutate()}} id="delete-post" textValue="Delete post" variant="danger">
            <Label>Delete Post</Label>
            <MdDeleteSweep className="text-red-500"/>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>

    </>
  )
}
