import React, { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import { useHistory } from "react-router-dom"
import ReactLoading from "react-loading"
import PostCard from "./PostCard"
import { firestore } from "../firebase"

export default function Dashboard() {
  const [error, setError] = useState("")
  const { logout } = useAuth()
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])
  const history = useHistory()

  useEffect(() => {
    //create an async function
    const getdata = async () => {
      const tmpArr = []
      firestore
        .collection("posts")
        .doc("top_posts")
        .collection("current")
        .get()
        .then((querySnapshot) => {
          querySnapshot.forEach((doc) => {
            tmpArr.push({ id: doc.id, data: doc.data() })
          })
          setData(tmpArr)
          setLoading(false)
        })
    }

    // Only fetch data on mount
    getdata()
  }, [])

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
      {loading == true ? (
        <ReactLoading type="spin" color="#0000FF" height={100} width={50} />
      ) : (
        data.map((dataIn) => {
          return (
            <div key={dataIn.id}>
              <button onClick={add_Posts}>Add Data</button>
              <div className={dataIn.key}>
                <PostCard data={dataIn} />{" "}
              </div>
            </div>
          )
        })
      )}
    </>
  )
}
