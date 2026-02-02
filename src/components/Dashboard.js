import React, { useState, useEffect, useCallback } from "react"
import { Card, Button, Alert } from "react-bootstrap"
import { useAuth } from "../contexts/AuthContext"
import { Link, useHistory } from "react-router-dom"
import ReactLoading from "react-loading";
import PostCard from "./PostCard"
import { functions, firestore} from "../firebase"

export default function Dashboard() {
  const [error, setError] = useState("")
  const { currentUser, logout } = useAuth()
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const history = useHistory();

  // Optimized: useCallback to avoid recreating function on every render
  const getdata = useCallback(async () => {
      const tmpArr = [];
      try {
        const querySnapshot = await firestore.collection("posts").doc("top_posts").collection("current").get();
        querySnapshot.forEach((doc) => {
          tmpArr.push({"id":doc.id,"data":doc.data()});
        });
        setData(tmpArr);
      } catch (e) {
        console.error("Error fetching data: ", e);
      } finally {
        setLoading(false)
      }
  }, []);

  // Optimized: Added dependency array to prevent infinite loop or unnecessary runs
  useEffect(() => {
   if(loading){
    getdata();
   }
  }, [loading, getdata]);

  async function handleLogout() {
    setError("")

    try {
      await logout()
      history.push("/login")
    } catch {
      setError("Failed to log out")
    }
  }

  const add_Posts = async () => {
    setError("")

    try {
      history.push("/make_post")
    } catch {
      setError("Failed to render make_post")
    }
  }


  return (
    <>
       {loading ? (
        <ReactLoading type="spin" color="#0000FF" height={100} width={50} />
       ) : (
        <div>
          {/* Optimized: Moved button outside map to reduce DOM nodes */}
          <button onClick={add_Posts}>Add Data</button>
          {data.map(dataIn => (
            // Optimized: Added key prop for list performance
            <div key={dataIn.id}>
              <PostCard data={dataIn} />
            </div>
          ))}
        </div>
       )}
    </>
  )
}
