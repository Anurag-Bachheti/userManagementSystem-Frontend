import { useState, useEffect } from 'react'

//api
import {getPost, deletePost} from '../api/PostApi'

const Posts = () => {

    const[data, setData] = useState([]);

  const getPostData = async() => {
    const res = await getPost();
    console.log(res.data);
    setData(res.data);
  }

 useEffect(()=> {
    getPostData();
  }, [])

  const handleDeletePost = async(id) => {
    try {
        const res = await deletePost(id);
        if(res.status === 200){
            const newUpdatedPosts = data.filter((currPost)=> {
                return currPost.id !== id
            });
            setData(newUpdatedPosts);
        }else{
            console.log("Failed to delete the post:", res.status);
        }
    } catch (error) {
        console.log(error);
    }
  };

  return (
    <>
      <h1>Hello Post</h1>
      <ul>
        {
          data.map((currElem) => {
            const {id, body, title} = currElem;
            return <li key={id}>
                <p>{title}</p>
                <p>{body}</p>
                <button>Edit</button>
                <button onClick={()=> handleDeletePost(id)}>Delete</button>
            </li>
          })
        }
      </ul>
    </>
  )
}

export default Posts;
