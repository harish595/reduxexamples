// import React from 'react'
// import { buyCake } from '../reduxstore/cakes/cakeAction';
// import { connect } from 'react-redux';

// const CakesComponent = (props) => {
//   console.log(props);
//   return (
//     <div>
//         <h1>Total number of Cakes : {props.numOfCakes} </h1>

//         <button onClick={props.buyCake}>Buy Cake</button>
//     </div>
//   )
// }

// const mapStateToProps = (state)=>{
//     return {
//       numOfCakes : state.numOfCakes
//     }
// }

// const mapDispatchToProps = dispatch =>{
//   return {
//     buyCake:()=>dispatch(buyCake())
//   }
// }
// export default connect(mapStateToProps , mapDispatchToProps)(CakesComponent)




import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { buyCake } from '../reduxstore/cakes/cakeAction';


const CakesComponent = () => {
  let data = useSelector((state)=>state.cake.numOfCakes);
  let dispatch = useDispatch();
  return (
    <div>
        <h1>Total number of Cakes :{data} </h1>
        <button onClick={()=>dispatch(buyCake())}>Buy Cake</button>
    </div>
  )
}


export default CakesComponent;