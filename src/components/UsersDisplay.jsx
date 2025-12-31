import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../reduxstore/users/fetchActions';

const UsersDisplay = () => {
    let users = useSelector(state=>state.user.users)
    let dispatch = useDispatch();


    let fethcData=()=>{
         dispatch(fetchUsers());
    }
  return (
    <div>
        <button onClick={fethcData}>Fetch User</button>

        {
            users.loading ? (<h1>Loading...</h1>) : users.error?(<h2>{users.error}</h2>):(
                <div>

                    <h1>User list</h1>
                    {
                        users && users.map((user,i)=>{
                            return <li key={i}>{user.login}</li>
                        })
                    }
                </div>
            )
        }
    </div>
  )
}

export default UsersDisplay